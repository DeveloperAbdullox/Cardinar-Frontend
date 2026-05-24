import Language from './language/language'
import { LeftSide } from './leftSide/leftSide'
import Navbar from './Navbar'
import { RightSide } from './rightSide/rightSide'
import { Search } from './search/search'

export default function Header () {
    return (
        <header>
            <div className='w-full bg-[rgba(255,255,255,1)] h-[78px] flex items-center pl-[170px]'>
                <LeftSide/>
                <Search/>
                <RightSide/>
                <Language/>
            </div>
            <Navbar/>
        </header>
    )
}