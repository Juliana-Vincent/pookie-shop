import FeatureCard from "../components/FeatureCard";
import Newsletter from "../components/Newsletter";

export default function AboutUs() {
  const cardData = [
    { emoji: "☁️", title: "Cloud Soft", description: "The softest stuffing known to pookies." },
    { emoji: "💖", title: "Hand Crafted", description: "Every pookie has its own personality." },
    { emoji: "🌍", title: "Eco Friendly", description: "Sustainable materials for a happy planet." },
  ];

  return (
    <div className="pt-32 px-6 max-w-4xl mx-auto">
      <h1 className="text-5xl font-display text-pookie-pink mb-8">About Us 🧸</h1>
      <p className="text-lg text-gray-700 font-body mb-6">
        At Pookie Shop, we believe in the magic of cuddles and the joy of soft, huggable companions. 
        Our mission is to create the most adorable and high-quality plush toys that bring smiles to faces of all ages.
      </p>
      <p className="text-lg text-gray-700 font-body mb-6">
        Each Pookie is hand-crafted with love and care, using only the softest materials to ensure maximum snuggle potential. 
        Whether you're looking for a cute friend for yourself or a special gift for a loved one, our collection has something for everyone.
      </p>
      <p className="text-lg text-gray-700 font-body">
        Join us on this cuddly adventure and discover the perfect Pookie to brighten your day! 💖
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 my-16">
        {cardData.map((card, index) => (
          <FeatureCard 
            key={index}
            index={index}
            emoji={card.emoji}
            title={card.title}
            description={card.description}
          />
        ))}
      </div>

      <Newsletter />
    </div>
  )
}