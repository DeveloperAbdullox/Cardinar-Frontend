import Image from 'next/image'

export const LeftSide = () => {
    return (
        <div>
            <Image
                src={'/cardinar-logo.png'}
                alt="logo"
                width={172}
                height={33}
            />
        </div>
    )
}