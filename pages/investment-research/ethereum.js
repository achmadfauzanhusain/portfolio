import Link from "next/link"

const Ethereum = () => {
    return (
        <div className="relative w-[95%] sm:w-[90%] lg:w-[80%] mx-auto mt-16 md:mt-18">
            <Link href="/" className="text-blue-500 hover:text-blue-700">
                Back
            </Link>

            <div className="mt-16">
                <h1 className="font-bold text-3xl md:text-4xl">Ethereum</h1>
                <p className="text-sm md:text-lg opacity-50">My thoughts about ethereum</p>

                <p className="mt-8 text-sm md:text-lg">
                    ethereum is the best platform to build web3 app because of its smart contract capabilities and large developer community.
                    and i think agentic AI will be the next big thing in crypto space
                    so, agentic AI transaction with other agentic AI will use crypto, its bcause crypto is programmable money.
                </p>
            </div>

            <p className="text-sm md:text-lg mt-8">- fauzanhusain</p>
        </div>
    )
}

export default Ethereum