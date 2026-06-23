import "./Team.css"

export default function Team() {
    return (
        <div className="team-container">
            <div className="team-blurb-container">
                <h3>OUR TEAM!</h3>
                <p>Introducing the IMPEC construction team!
                    Consisting of Hazel, Marc and David. Hazel 
                    is your first point of contact. Administration,
                    accounting and marketing extraodinaire. Marc 
                    is the head of our building team. A qualified 
                    and experience builder with 10+ years 
                    experience in the field. David our building 
                    apprentice, has a great work ethic and an eye 
                    for detail.</p>
            </div>
            <div className="team-inside-container">
                <img src="src/Images/team1.jpg" alt="Team member"/>
                <img className="right-image" src="src/Images/team2.jpg" alt="Team member"/>
                <img src="src/Images/team3.jpg" alt="Team member"/>
            </div>
        </div>
    )
}