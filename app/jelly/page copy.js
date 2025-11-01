import Image from "next/image";

export default async function JellyPage(){
    const jellyResponse = await fetch('https://jellybellywikiapi.onrender.com/api/Beans')
    const jellyData = await jellyResponse.json();
    // console.log(jellyData)
    return(
        <div>
            Jelly Page
            <table>
                <thead>
                    <tr>
                        <th>Image</th>
                        <th>Flavor</th>
                        <th>Description</th>
                    </tr>
                </thead>
                <tbody>
                    {jellyData.items.map(jelly => (
                        <tr key={jelly.beanId}>
                            <td>
                                <Image 
                                    src={jelly.imageUrl} 
                                    alt="jellyimage"
                                    width={50}
                                    height={50}
                                ></Image>
                            </td>
                            <td>{jelly.flavorName}</td>
                            <td>{jelly.description}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}