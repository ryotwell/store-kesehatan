import { Button } from '@/Components/ui/button';
import { PageProps } from '@/types';
import { Head, Link } from '@inertiajs/react';

export default function Welcome({
    auth,
}: PageProps) {
    return (
        <div className="p-10">
            <Head title="Some" />

            <div className="mb-10">
                Ini Halaman Some
            </div>

            <Button>
                <Link href="/">
                    Go to Welcome Page
                </Link>
            </Button>
        </div>
    )
}
