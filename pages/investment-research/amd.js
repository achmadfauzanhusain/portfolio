import Link from "next/link"

const Amd = () => {
    return (
        <div className="relative w-[95%] sm:w-[90%] lg:w-[80%] mx-auto mt-16 md:mt-18">
            <Link href="/" className="text-blue-500 hover:text-blue-700">
                Back
            </Link>

            <div className="mt-16">
                <h1 className="font-bold text-3xl md:text-4xl">AMD</h1>
                <p className="text-sm md:text-lg opacity-50">My thoughts about AMD</p>

                <p className="mt-8 text-sm md:text-lg">
                    first of all, am very interested about CPU and semiconductor. so, i see AMD very innovative and more cheap about CPU than intel.
                    ceo of AMD company have a great portfolio in semiconductor industry too.
                </p>
            </div>

            <p className="text-sm md:text-lg mt-8">- fauzanhusain</p>
        </div>
    )
}

export default Amd