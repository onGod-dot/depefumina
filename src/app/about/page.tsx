import Image from 'next/image'

export default function AboutPage() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <div className="relative h-[40vh] bg-gray-900">
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative h-full flex items-center justify-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white">About Deperfumania</h1>
        </div>
      </div>

      {/* Story Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-8">Our Story</h2>
          <div className="prose prose-lg">
            <p>
              Founded with a passion for exceptional fragrances, Deperfumania has been at the forefront of luxury perfumery since our inception. 
              Our journey began with a simple yet profound vision: to bring the world's most exquisite scents to those who appreciate the art of perfumery.
            </p>
            <p>
              Each fragrance in our collection is carefully curated, representing the perfect harmony of traditional craftsmanship and modern innovation. 
              We work directly with master perfumers and renowned houses to ensure that every scent tells a unique story.
            </p>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="bg-gray-50 py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-xl font-semibold mb-4">Quality</h3>
                <p className="text-gray-600">
                  We are committed to offering only the finest quality fragrances, sourced from the most reputable houses in the industry.
                </p>
              </div>
            </div>
            <div className="text-center">
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-xl font-semibold mb-4">Authenticity</h3>
                <p className="text-gray-600">
                  Every perfume in our collection is authentic and genuine, ensuring you receive exactly what you expect.
                </p>
              </div>
            </div>
            <div className="text-center">
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-xl font-semibold mb-4">Expertise</h3>
                <p className="text-gray-600">
                  Our team of fragrance experts is dedicated to helping you find your perfect scent.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Meet Our Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="relative w-48 h-48 mx-auto mb-4 rounded-full overflow-hidden">
                <Image
                  src="/images/team1.jpg"
                  alt="Team Member"
                  fill
                  className="object-cover"
                />
              </div>
              <h3 className="text-xl font-semibold">Sarah Johnson</h3>
              <p className="text-gray-600">Founder & Creative Director</p>
            </div>
            <div className="text-center">
              <div className="relative w-48 h-48 mx-auto mb-4 rounded-full overflow-hidden">
                <Image
                  src="/images/team2.jpg"
                  alt="Team Member"
                  fill
                  className="object-cover"
                />
              </div>
              <h3 className="text-xl font-semibold">Miss Isabel Dami Baah </h3>
              <p className="text-gray-600">Sales Personal </p>
            </div>
            <div className="text-center">
              <div className="relative w-48 h-48 mx-auto mb-4 rounded-full overflow-hidden">
                <Image
                  src="/images/team3.jpg"
                  alt="Team Member"
                  fill
                  className="object-cover"
                />
              </div>
              <h3 className="text-xl font-semibold">Emma Rodriguez</h3>
              <p className="text-gray-600">Customer Experience Manager</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
} 