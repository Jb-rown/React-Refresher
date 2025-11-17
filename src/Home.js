
import { useState } from "react";
const Home = () => {
   
   const [name, setName] = useState("John");
   const [count, setCount] = useState(0);

    const handleClick =() =>{
        setName("Emily");
    
       
    }
    const incrementCount = () => {
        setCount(count + 1);
    }
//    function incrementCount() {
//         setCount(count + 1);
//     }
    const decrementCount = () => {
        setCount(count - 1);
    } 
    return ( 
        <div className="Home">
            <h2>HomePage</h2><br/><hr/>
            <ExampleTwo Name="John" Age={23} Job="Front-End Developer"/>
            <ExampleTwo Name="Emily" Age={33} Job="Back-End Developer"/>
            <ExampleTwo Name="Brown" Age={24} Job="Full-stack Developer"/>
            <ExampleTwo Name="Ouma" Age={25} Job="Machine Learning Engineer"/>
            <ExampleTwo Name="Alice" Age={29} Job="Data Scientist"/>
            <ExampleTwo Name="Bob" Age={31} Job="DevOps Engineer"/>
            <Library Title="The Great Gatsby" Author="F. Scott Fitzgerald" Description="A novel set in the Jazz Age that tells the story of Jay Gatsby's unrequited love for Daisy Buchanan." Date="1925"/>
            <Library Title="To Kill a Mockingbird" Author="Harper Lee" Description="A novel about racial injustice in the Deep South, seen through the eyes of young Scout Finch." Date="1960"/>
            <Library Title="1984" Author="George Orwell" Description="A dystopian novel that explores themes of totalitarianism, surveillance, and individuality." Date="1949"/>
            <Library Title="Pride and Prejudice" Author="Jane Austen" Description="A classic romance novel that delves into issues of class, marriage, and societal expectations." Date="1813"/>
         
            <button onClick={handleClick}>Click Me</button><br/>
            <p>Hello {name}</p><br/>
            <button onClick={incrementCount}>Increment Count</button><br/>
            <p>Count: {count}</p><br/>
            <button onClick={decrementCount}>Decrement Count</button>
            <hr/>

        </div>
     );
}
const ExampleTwo = (props) => {
    return (
        <div>
            <h3>Name:{props.Name}</h3><br/>
            <h3>Age:{props.Age}</h3><br/>
            <h3>Job:{props.Job}</h3><br/><hr/>
        </div>
    )
}
const Library = (props)=>{
    return(
        <div className="Card">
            <h2>Title:{props.Title}</h2>
            <h3>Author:{props.Author}</h3>
            <p>Description:{props.Description}</p>
            <p>Date:{props.Date}</p>
        </div>
    )
}
// const Example = () => {
//     return ( 
//         <div>
//             <div>
//                 <h3>Name: John</h3><br/>
//                 <h3>Age: 23</h3><br/>
//                 <h3>Job: Front-End Developer</h3><br/>
//             </div>
//             <div>
//                 <h3>Name: Emily</h3><br/>
//                 <h3>Age: 33</h3><br/>
//                 <h3>Job: Back-End Developer</h3><br/>
//             </div>
//             <div>
//                 <h3>Name: Brown</h3><br/>
//                 <h3>Age: 24</h3><br/>
//                 <h3>Job: Full-stack Developer</h3><br/>
//             </div>
//             <div>
//                 <h3>Name: Ouma</h3><br/>
//                 <h3>Age: 25</h3><br/>
//                 <h3>Job: Machine Learning Engineer</h3><br/>
//             </div>
//         </div>
//     )

// }

export default Home;