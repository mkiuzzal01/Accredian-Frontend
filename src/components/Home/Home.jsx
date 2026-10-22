import FAQ from "../FAQ/FAQ";
import Hero from "../Hero/Hero";
import Refer from "../Refer/Refer";
import Refer_Benefits from "../Refer_Benefits/Refer_Benefits";

const Home = () => {
    return (
        <div>
            <Hero></Hero>
            <Refer></Refer>
            <Refer_Benefits></Refer_Benefits>
            <FAQ></FAQ>
        </div>
    );
};

export default Home;