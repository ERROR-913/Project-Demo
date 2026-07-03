import Hero from "../components/Hero";
import ServiceCard from "../components/ServiceCard";

function Home() {
  const services = [
    {
      title: "Home Cleaning",
      description: "Professional cleaning service for your home.",
      image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=500",
    },
    {
      title: "Electrician",
      description: "Experienced electricians for all electrical work.",
      image: "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=500",
    },
    {
      title: "Plumber",
      description: "Quick plumbing repair and installation service.",
      image: "https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=500",
    },
  ];

  return (
    <>
      <Hero />

      <div className="container my-5">
        <h2 className="text-center mb-4">Our Services</h2>

        <div className="row">
          {services.map((service, index) => (
            <ServiceCard
              key={index}
              title={service.title}
              description={service.description}
              image={service.image}
            />
          ))}
        </div>
      </div>
    </>
  );
}

export default Home;