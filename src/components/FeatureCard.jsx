const FeatureCard = ({ emoji, title, description, index }) => {
  return (
    <div className="group text-center p-10 bg-white rounded-[3rem] shadow-xl shadow-pink-100/50 border border-pink-50 animate-bounce-slow max-w-xs transition-all hover:scale-105"
    style={{ 
        animationDelay: `${index * 0.7}s` 
      }}>
      <div className="text-5xl mb-4 drop-shadow-sm">{emoji}</div>
      <h3 className="font-extrabold text-2xl text-pookie-pink mb-2 group-hover:text-pookie-pink-dark transition-colors">
        {title} 
      </h3>
      <p className="text-gray-400 font-medium leading-relaxed">
        {description}
      </p>
    </div>
  );
};

export default FeatureCard;