import Link from "next/link";

export default function PageTab() {
    return (
        <>
            <div className="flex flex-col services-list sidebar__single sidebar__post relative z-10">
            <Link className="active" style={{paddingLeft: '15px'}} href="#" >Web Design</Link>
            <Link style={{paddingLeft: '15px'}} href="#" >Software Development</Link>
            <Link style={{paddingLeft: '15px'}} href="#" >Product Management</Link>
            <Link style={{paddingLeft: '15px'}} href="#" >Graphic Design</Link>
            <Link style={{paddingLeft: '15px'}} href="#" >Marketing</Link>
            </div>
        </>
    )
}