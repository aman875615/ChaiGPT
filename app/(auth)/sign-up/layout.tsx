import React from 'react'

const AuthLayout = ({ children }: { children: React.ReactNode }) => {
    return (
        <section className='flex flex-col min-h-screen'>
            <div className='flex-1 flex items-center justify-center'>{children}</div>
        </section>
    )
}

export default AuthLayout;
