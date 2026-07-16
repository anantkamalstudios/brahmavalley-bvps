import { useHero } from "../../../hooks/usePublicData";

const HeroSection = ({ heroKey, backgroundImage, title, subtitle, overlay = false }) => {
    const { data: apiHero } = useHero(heroKey);

    const resolvedImage = apiHero?.imageUrl || backgroundImage;
    const resolvedTitle = apiHero?.title || title;
    const resolvedSubtitle = apiHero?.subtitle ?? subtitle;
    const resolvedOverlay = apiHero ? apiHero.overlay : overlay;

    return (
        <section
            className="w-full bg-center bg-cover bg-no-repeat flex items-center justify-center relative"
            style={{ backgroundImage: `url('${resolvedImage}')` }}
        >
            {resolvedOverlay && <div className="absolute inset-0 bg-black/50"></div>}

            <div className="relative text-center px-6 py-32">
                <h1
                    data-aos="fade-up"
                    className="text-white text-4xl md:text-5xl font-semibold font-heading"
                >
                    {resolvedTitle}
                </h1>

                <p
                    data-aos="fade-up"
                    data-aos-delay="200"
                    className="text-white mt-4 text-lg font-heading"
                >
                    {resolvedSubtitle}
                </p>
            </div>
        </section>
    );
};

export default HeroSection;
