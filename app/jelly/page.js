import JellyList from "./jelly-list";

export default async function JellyPage(){
    const jellyResponse = await fetch('https://jellybellywikiapi.onrender.com/api/Beans')
    const jellyData = await jellyResponse.json();
    
    return(
        <div>
            Jelly Page
            <JellyList items={jellyData.items} />
        </div>
    )
}