import { PageProps } from '@/types';
import { Head, Link } from '@inertiajs/react';

export default function Welcome({
    auth,
}: PageProps) {
    return (
        <div className="bg-red-600">
            <Head title="Hello World" />
            Welcome {JSON.stringify(auth)}
        </div>
    )
}
