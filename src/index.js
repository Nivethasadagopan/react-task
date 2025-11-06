import ReactDOM from 'react-dom/client';
import "./style.css"
import pic1 from "./assets/images/pic1.jpg"
import pic2 from "./assets/images/pic2.jpg"
import pic3 from "./assets/images/pic3.jpg"
import pic4 from "./assets/images/pic4.jpg"
import pic5 from "./assets/images/pic5.jpg"
import pic6 from "./assets/images/pic6.jpg"
import pic7 from "./assets/images/pic7.jpg"
import pic8 from "./assets/images/pic8.jpg"

const root = ReactDOM.createRoot(document.getElementById("root"))


function DogCard({ title, image }) {
  return (
    <div className="dog-card">
      <img src={image} alt={title} />
      <h3>{title}</h3>
    </div>
  );
}


var dogPics = [
  { 
    title: "Julie's Rabbit Ears", 
    image: pic1 
  },
  { 
    title: "The Innocent Look", 
    image: pic2 },
  { 
    title: "Big Eyed Buggy", 
    image: pic3 },
  { 
    title: "The Saint Doggo", 
    image: pic4 },
  { 
    title: "Big Eyed Buggy", 
    image: pic5},
  { 
    title: "The Innocent Look", 
    image: pic6 },
  { 
    title: "The Saint Doggo", 
    image: pic7 },
  { 
    title: "Julie's Rabbit Ears", 
    image: pic8 },
];


root.render(
    <div className='dog-gallery'>
        {dogPics.map((dog,index) =>(
         
         <DogCard key={index} title={dog.title} image={dog.image}/>
         
        ))}
    </div>
);