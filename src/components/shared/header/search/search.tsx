import Image from "next/image"

export const Search = () => {
    return (
        <form className="w-[520px] h-[42px] flex items-center ml-[337px] overflow-hidden">
            <input 
                type="search"
                placeholder="Поиск"
                className="w-[400px] h-full rounded-lg placeholder:text-gray-400 placeholder:pl-[10px] bg-[rgba(30,30,30,1)] bg-neutral-950/5"
            />
            <button type="submit" className="flex items-center gap-[9px] justify-center rounded-r-lg bg-[rgba(30,30,30,1)] w-[100px] h-full ml-[20px]">
                <span>Search</span>
                <Image
                    src={'/eva_search-outline.svg'}
                    alt="search"
                    width={20}
                    height={21}
                />
            </button>
        </form>
    )
}