import Image from "next/image"
import { Divider } from "../divider"

export const RightSide = () => {
    return (
        <div className="flex items-center ml-[39px]">
            <Divider/>
            <button type="button">
                <Image
                    src={'/cart.svg'}
                    alt="cart"
                    width={24}
                    height={24}
                    className="ml-[27px] mr-[27px]"
                />
            </button>
            <Divider/>
            <button>
                <Image
                    src={'/user-add.svg'}
                    alt="user"
                    width={26}
                    height={27}
                    className="ml-[27px]"
                />
            </button>
        </div>
    )
}