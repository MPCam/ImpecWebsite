import HomeImages from "../components/HomeImages/HomeImages";
import PromiseBox from "../components/PromiseBox/PromiseBox";
import Reviews from "../components/Reviews/Reviews";
import WelcomeMessage from "../components/WelcomeMessage/WelcomeMessage";
import "./BackgroundColor.css"


export default function Home() {
    return (
        <div className="background-color">
            <WelcomeMessage/>
            <PromiseBox
            promise = "Integrity" 
            description = "We stand with what me promise and deliver. High quality and long-lasting results are what we are about."/>
            <PromiseBox
            promise = "Passion" 
            description = "Building and renovations are what we love to do, and we love happy customers. "/>
            <PromiseBox
            promise = "Creativity" 
            description = "We are open to try new things! Have an interesting idea? We can help make that happen."/>
            <PromiseBox
            promise = "Flexible" 
            description = "We want to work with you. Flexibility allows everything to flow and get the desired result."/>
            <HomeImages/>
            <div className="review-row">
            <Reviews review = "Mary Lane" 
            reviewDescription = "I have been wanting to redo my kitchen for the last 10 years. I heard from a friend about how IMPEC construction had just done a wonderful job on their bathroom. I contacted them the next day and have had a wonderful experience."/>
            <Reviews review = "John Wright" 
            reviewDescription = "I previously hired someone to do my deck, but he had botched the job and than never returned to finish the job. I was a bit wary about getting someone else, but I am glad I did. Finished everything on time and it looks amazing."/>
            <Reviews review = "Alex Smith" 
            reviewDescription = "My house is quite small, but I have family visit regularly so was wanted to get a small cabin built on my property for visitors. IMPEC really listened to my needs and delivered the perfect solution. My family loves visiting."/>
            </div>
        </div>
    )
}