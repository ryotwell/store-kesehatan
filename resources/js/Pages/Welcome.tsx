import { Button } from '@/Components/ui/button';
import { PageProps } from '@/types';
import { Head, Link } from '@inertiajs/react';

export default function Welcome({
    auth,
}: PageProps) {
    return (
        <div className="p-10">
            <Head title="Hello World" />

            <div className="mb-10">
                Ini Halaman Welcome
            </div>

            <Button>
                <Link href="/some">
                    Go to Some Page
                </Link>
            </Button>
        </div>
    )
}
