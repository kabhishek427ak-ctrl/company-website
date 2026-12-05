import Link from "next/link";

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
    return (
        <div>
            <nav>
                <li>
                    <Link href="/services">All Services</Link>
                </li>
                <ul>
                    <li><Link href="/services/web-development">Web Development</Link></li>
                    <li><Link href="/services/mobile-app-development">Mobile App Development</Link></li>
                    <li><Link href="/services/ui-ux-design">UI/UX Design</Link></li>
                    <li><Link href="/services/digital-marketing">Digital Marketing</Link></li>
                </ul>
            </nav>
            <main>{children}</main>
        </div>
    );
}