import React, { ReactNode } from 'react';
import Link from 'next/link';

export default function DashboardLayout({ children }: { children: ReactNode }) {
    return (
        <div className='flex min-h-100vh'>
            <aside
                style={{
                    width: 240,
                    padding: '1rem',
                    boxSizing: 'border-box',
                    borderRight: '1px solid rgba(0,0,0,0.06)'
                }}
            >
                <nav>
                    <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                        <li style={{ marginBottom: '0.5rem' }}>
                            <Link href="/dashboard">Dashboard</Link>
                        </li>
                        <li style={{ marginBottom: '0.5rem' }}>
                            <Link href="/dashboard/profile">Profile</Link>
                        </li>
                        <li style={{ marginBottom: '0.5rem' }}>
                            <Link href="/dashboard/blog">Blog</Link>
                        </li>
                      </ul>
                </nav>
            </aside>

            <main style={{ flex: 1, padding: '1rem' }}>{children}</main>
        </div>
    );
}