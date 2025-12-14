import Link from 'next/link';
import React from 'react';

const NotFound404 = () => {
    return (
        <div className='min-h-screen flex justify-center items-center'>
            <h2>404 | you page not found</h2>
            <Link href={'/'} className='underline'>Go to Home</Link>
        </div>
    );
};

export default NotFound404;