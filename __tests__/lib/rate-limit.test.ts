jest.mock("@upstash/redis", () => ({
  Redis: jest.fn(),
}));

jest.mock("@upstash/ratelimit", () => ({
  Ratelimit: Object.assign(jest.fn(), {
    slidingWindow: jest.fn(),
  }),
}));

describe("Contact Rate Limiter", () => {
  const originalRedisUrl = process.env.UPSTASH_REDIS_REST_URL;
  const originalRedisToken = process.env.UPSTASH_REDIS_REST_TOKEN;

  let RedisMock: jest.Mock;
  let RatelimitMock: jest.Mock;
  let slidingWindowMock: jest.Mock;
  let mockLimit: jest.Mock;

  let checkContactRateLimit: (identifier: string) => Promise<unknown>;

  beforeEach(async () => {
    jest.resetModules();

    process.env.UPSTASH_REDIS_REST_URL = "https://test-redis.upstash.io";
    process.env.UPSTASH_REDIS_REST_TOKEN = "test-token";

    const redisModule = await import("@upstash/redis");
    const rateLimitModule = await import("@upstash/ratelimit");

    RedisMock = redisModule.Redis as unknown as jest.Mock;

    RatelimitMock = rateLimitModule.Ratelimit as unknown as jest.Mock;

    slidingWindowMock = rateLimitModule.Ratelimit.slidingWindow as jest.Mock;

    mockLimit = jest.fn();

    RedisMock.mockImplementation(() => ({
      mockRedis: true,
    }));

    slidingWindowMock.mockReturnValue("mock-sliding-window");

    RatelimitMock.mockImplementation(() => ({
      limit: mockLimit,
    }));

    mockLimit.mockResolvedValue({
      success: true,
      limit: 5,
      remaining: 4,
      reset: Date.now() + 600000,
    });

    const helperModule = await import("@/lib/rate-limit");

    checkContactRateLimit = helperModule.checkContactRateLimit;
  });

  afterAll(() => {
    if (originalRedisUrl === undefined) {
      delete process.env.UPSTASH_REDIS_REST_URL;
    } else {
      process.env.UPSTASH_REDIS_REST_URL = originalRedisUrl;
    }

    if (originalRedisToken === undefined) {
      delete process.env.UPSTASH_REDIS_REST_TOKEN;
    } else {
      process.env.UPSTASH_REDIS_REST_TOKEN = originalRedisToken;
    }

    jest.restoreAllMocks();
  });

  it("creates a Redis instance with configured credentials", async () => {
    await checkContactRateLimit("203.0.113.10");

    expect(RedisMock).toHaveBeenCalledWith({
      url: "https://test-redis.upstash.io",
      token: "test-token",
    });
  });

  it("creates a sliding window limiter with 5 requests per 10 minutes", async () => {
    await checkContactRateLimit("203.0.113.10");

    expect(slidingWindowMock).toHaveBeenCalledWith(5, "10 m");

    expect(RatelimitMock).toHaveBeenCalledWith(
      expect.objectContaining({
        limiter: "mock-sliding-window",
        prefix: "contact-form",
        analytics: false,
      }),
    );
  });

  it("checks the rate limit for the supplied identifier", async () => {
    await checkContactRateLimit("203.0.113.10");

    expect(mockLimit).toHaveBeenCalledWith("203.0.113.10");
  });

  it("returns the successful rate limit result", async () => {
    const expectedResult = {
      success: true,
      limit: 5,
      remaining: 4,
      reset: Date.now() + 600000,
    };

    mockLimit.mockResolvedValue(expectedResult);

    const result = await checkContactRateLimit("203.0.113.10");

    expect(result).toEqual(expectedResult);
  });

  it("returns the exceeded rate limit result", async () => {
    const expectedResult = {
      success: false,
      limit: 5,
      remaining: 0,
      reset: Date.now() + 60000,
    };

    mockLimit.mockResolvedValue(expectedResult);

    const result = await checkContactRateLimit("203.0.113.10");

    expect(result).toEqual(expectedResult);
  });

  it("throws when the Redis URL is missing", async () => {
    delete process.env.UPSTASH_REDIS_REST_URL;

    await expect(checkContactRateLimit("203.0.113.10")).rejects.toThrow(
      "Upstash Redis is not configured.",
    );

    expect(RedisMock).not.toHaveBeenCalled();
  });

  it("throws when the Redis token is missing", async () => {
    delete process.env.UPSTASH_REDIS_REST_TOKEN;

    await expect(checkContactRateLimit("203.0.113.10")).rejects.toThrow(
      "Upstash Redis is not configured.",
    );

    expect(RedisMock).not.toHaveBeenCalled();
  });

  it("propagates Redis errors", async () => {
    mockLimit.mockRejectedValue(new Error("Redis connection failed"));

    await expect(checkContactRateLimit("203.0.113.10")).rejects.toThrow(
      "Redis connection failed",
    );
  });

  it("reuses the initialized rate limiter", async () => {
    await checkContactRateLimit("203.0.113.10");
    await checkContactRateLimit("203.0.113.11");

    expect(RedisMock).toHaveBeenCalledTimes(1);
    expect(RatelimitMock).toHaveBeenCalledTimes(1);
    expect(slidingWindowMock).toHaveBeenCalledTimes(1);
    expect(mockLimit).toHaveBeenCalledTimes(2);
  });
});
