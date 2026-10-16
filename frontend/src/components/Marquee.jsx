const ITEMS = [
    "Verständliche Beratung",
    "Individuelle Planung",
    "Zahnerhalt",
    "Hochwertiger Zahnersatz",
    "Eigenes Praxislabor",
    "Implantologie in Großbettlingen",
];

export const Marquee = () => {
    const row = [...ITEMS, ...ITEMS];
    return (
        <div
            data-testid="editorial-marquee"
            aria-hidden="true"
            className="overflow-hidden border-y border-[#F0D99E]/70 bg-white py-5 select-none"
        >
            <div className="marquee-track flex w-max items-center gap-10 pr-10">
                {[0, 1].map((half) => (
                    <div key={half} className="flex items-center gap-10">
                        {row.map((item, i) => (
                            <span key={`${half}-${i}`} className="flex items-center gap-10">
                                <span className="whitespace-nowrap text-[#575834] font-light text-lg tracking-wide">
                                    {item}
                                </span>
                                <span className="inline-block w-2 h-2 rotate-45 bg-[#F0D99E]" />
                            </span>
                        ))}
                    </div>
                ))}
            </div>
        </div>
    );
};
