import AwardsSlider from "../components/AwardsSlider";
import award1 from '../images/image4.jpg';
import award2 from '../images/image3.jpg';
import award3 from '../images/image3.jpg';

const awards = [
  {
    image: award1,
    title: "Telangana Business Excellence Award 2024",
    text: "RIFTI has been honored with the Telangana Business Excellence Award..."
  },
  {
    image: award2,
    title: "Rajendra Prasad",
    text: "The RIFTI logo was officially unveiled by veteran actor Rajendra Prasad..."
  },
  {
    image: award3,
    title: "Indian Icon Award 2023",
    text: "RIFTI received the Indian Icon Award 2023 for Best Film School..."
  },
  {
    image: award3,
    title: "Indian Icon Award 2023",
    text: "RIFTI received the Indian Icon Award 2023 for Best Film School..."
  },
   {
    image: award1,
    title: "Telangana Business Excellence Award 2024",
    text: "RIFTI has been honored with the Telangana Business Excellence Award..."
  },
  {
    image: award2,
    title: "Rajendra Prasad",
    text: "The RIFTI logo was officially unveiled by veteran actor Rajendra Prasad..."
  },
];

export default function AwardsPage() {
 return (
    <div>
      {/* slide effect */}
      <AwardsSlider items={awards} effect="slide" />

      {/* OR fade effect */}
      {/* <AwardsSlider items={awards} effect="fade" /> */}
    </div>
  );
}
