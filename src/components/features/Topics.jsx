const categories = [
  {
    name: "Anime & Cosplay",
    emoji: "🎭",
    tags: ["Anime & Manga", "Cosplay"],
  },
  {
    name: "Art",
    emoji: "🎨",
    tags: [
      "Performing Arts",
      "Architecture",
      "Design",
      "Art",
      "Filmmaking",
      "Digital Art",
      "Photography",
    ],
  },
  {
    name: "Business & Finance",
    emoji: "💵",
    tags: [
      "Personal Finance",
      "Crypto",
      "Economics",
      "Business News & Discussion",
      "Deals & Marketplace",
      "Startups & Entrepreneurship",
      "Real Estate",
      "Stocks & Investing",
    ],
  },
  {
    name: "Collectibles & Other Hobbies",
    emoji: "☘️",
    tags: ["Model Building", "Collectibles", "Other Hobbies", "Toys"],
  },
  {
    name: "Education & Career",
    tags: ["Studying & Education", "Career"],
  },
  {
    name: "Fashion & Beauty",
    tags: [
      "Nails",
      "Hair",
      "Makeup",
      "Fashion",
      "Accessories & Jewelry",
      "Beauty & Grooming",
      "Weddings",
      "Tattoos & Piercings",
      "Skincare",
      "Watches",
      "Streetwear & Sneakers",
    ],
  },
  {
    name: "Food & Drinks",
    tags: [
      "Food & Recipes",
      "Food industry & Restaurants",
      "Non-Alcoholic Beverages",
      "Baking & Desserts",
      "Alcoholic Beverages",
      "Barbecues & Grilling",
      "Vegetarian & Vegan Food",
    ],
  },
  {
    name: "Games",
    tags: [
      "Other Games",
      "Gaming Consoles & Gear",
      "Esports",
      "Adventure Games",
      "Gaming News & Discussion",
      "Action Games",
      "Strategy Games",
      "Simulation Games",
      "Role-Playing Games",
      "Sports & Racing Games",
      "Tabletop Games",
      "Mobile Games",
    ],
  },
  {
    name: "Health",
    tags: [
      "Addiction Support",
      "Pregnancy",
      "Medical Health",
      "Trauma Support",
      "Mental Health",
    ],
  },
  {
    name: "Home & Garden",
    tags: [
      "Home Inspiration & Decor",
      "House Plants",
      "DIY & Crafts",
      "Gardening & Farming",
      "Sustainable Living",
      "Home Improvement",
    ],
  },
  {
    name: "Humanities & Law",
    tags: ["Ethics & Philosophy", "Law", "History", "Languages"],
  },
  {
    name: "Identity & Relationships",
    tags: [
      "Relationships",
      "Gender & Sexual Orientation",
      "Family & Parenting",
      "Religion & Spirituality",
      "Culture, Race & Ethnicity",
      "Love & Dating",
    ],
  },
  {
    name: "Internet Culture",
    tags: [
      "Memes",
      "Animals & Pets",
      "Cringe & Facepalm",
      "Reddit Meta",
      "Amazing",
      "Funny",
      "Crazzy & Shocking",
      "Wholesome & Heartwarming",
      "Interesting",
      "Oddly Satisfying",
    ],
  },
  {
    name: "Movies & TV",
    tags: [
      "Comedy Movies & Series",
      "Action Movies & Series",
      "Fantasy Movies & Series",
      "Documentary Movies & Series",
      "Drama Movies & Series",
      "Crime, Mystery, Thriller Movies & Series",
      "Animated Movies & Series",
      "Sci-Fi Movies & Series",
      "Romance Movies & Series",
      "Reality TV",
      "TV News & Discussion",
      "Superhero Movies & Series",
      "Horror Movies & Series",
      "Movie News & Discussion",
    ],
  },
  {
    name: "Music",
    tags: [
      "Musical Instruments & Singing",
      "Classical Music",
      "Indie & Alternative Music",
      "K-Pop",
      "Music News & Discussion",
      "Dance & Electronic Music",
      "Country Music",
      "Hip-Hop & Rap Music",
      "Other Music Genres",
      "Jazz Music",
      "Rock Music",
      "R&B Music",
      "Pop Music",
      "Metal Music",
      "Music Production",
    ],
  },
  {
    name: "Nature & Outdoors",
    tags: ["Fishing", "Camping & Hiking", "Hunting", "Nature & Wildlife"],
  },
  {
    name: "News & Politics",
    tags: ["News", "Politics", "Activism"],
  },
  {
    name: "Places & Travel",
    tags: [
      "Places in Africa",
      "Places in Europe",
      "Places in Australia & Oceania",
      "Places in Asia",
      "Places in South America",
      "Places in North America",
      "Places in the Middle East",
      "Travel & Holiday",
    ],
  },
  {
    name: "Pop Culture",
    tags: [
      "Generations & Nostalgia",
      "Creators & Influencers",
      "Celebrities",
      "Podcasts",
      "Streamers",
      "Tarot & Astrology",
    ],
  },
  {
    name: "Q&As & Stories",
    tags: ["Stories & Confessions", "Q&As"],
  },
  {
    name: "Reading & Writing",
    tags: ["Comics", "Books & Literature", "Writing"],
  },
  {
    name: "Scienes",
    tags: [
      "Biological Scienes",
      "Engineering",
      "Physics",
      "Mathematics",
      "Climate & Environment",
      "Other Sciences",
      "Science News & Discussion",
      "Psychology & Sociology",
      "Geography",
      "Data Science",
      "Chemistry",
      "Space & Astronomy",
    ],
  },
  {
    name: "Spooky",
    tags: [
      "Paranormal & Unexplained",
      "Weird & Unusual",
      "True Crime",
      "Creepy",
    ],
  },
  {
    name: "Sports",
    tags: [
      "Ice Hockey",
      "College Sports",
      "Basketball",
      "Bikes & Cycling",
      "Cricket",
      "Baseball",
      "Soccer",
      "Rugby",
      "Racket Sports",
      "Motor Sports",
      "Golf",
      "Wrestling & Combat Sports",
      "Football",
      "Winter Sports",
      "Water Sports",
      "Sports News & Discussion",
      "Other Sports",
    ],
  },
  {
    name: "Technology",
    tags: [
      "Consumer Electronics",
      "DIY Electronics",
      "Artificial Intelligence & Machine Learning",
      "Computers & Hardware",
      "Programming",
      "Software & Apps",
      "Virtual & Augmented Reality",
      "3D Printing",
      "Tech News & Discussion",
      "Streaming Services",
    ],
  },
  {
    name: "Vehicles",
    tags: [
      "Motorcycles",
      "Cars & Trucks",
      "Boating & Sailing",
      "Aviation",
      "Trans & Public Transportation",
    ],
  },
  {
    name: "Wellness",
    tags: [
      "Motivation & Self-Improvement",
      "Fitness",
      "Diet & Nutrition",
      "Weight Loss",
    ],
  },
  {
    name: "Adult Content",
    tags: ["Adult Content"],
  },
  {
    name: "Mature Topics",
    tags: [
      "No Topic/ Other Topic",
      "Smoking & Vaping",
      "Gambling",
      "Illegal & Recreational Drugs",
      "Guns & Weapons",
      "Military",
    ],
  },
];

export default function CategoryList({ filter, topics, setTopics }) {
  return (
    <div className="flex flex-col gap-6 p-4 max-w-[80vw] max-h-[50vh] overflow-y-auto">
      {categories.map(
        (category) =>
          (filter === "" ||
            category.tags.some(
              (tag) =>
                typeof tag === "string" &&
                tag.toLowerCase().trim().includes(filter.toLowerCase().trim()),
            )) && (
            <div key={category.name}>
              <h3 className="font-semibold text-black dark:text-white text-sm flex items-center gap-2 mb-2">
                <span>{category.emoji}</span> {category.name}
              </h3>

              <div className="flex flex-wrap gap-1">
                {category.tags.map((tag, i) => (
                  <div
                    key={i}
                    className={`flex items-center ${
                      topics.includes(tag)
                        ? "bg-gray-400 rounded-full pr-2"
                        : ""
                    }`}
                  >
                    <button
                      id="button"
                      type="button"
                      value={tag}
                      onClick={() =>
                        setTopics((prev) =>
                          prev.includes(tag) ? prev : [...prev, tag],
                        )
                      }
                      className={` text-xs px-3 h-8 rounded-full cursor-pointer font-semibold`}
                    >
                      {tag}
                    </button>

                    {topics.includes(tag) && (
                      <button
                        type="button"
                        className="ml-1 cursor-pointer text-xs w-4 h-4 flex items-center justify-center bg-black rounded-full text-gray-100"
                        onClick={() =>
                          setTopics((prev) =>
                            prev.filter((topic) => topic !== tag),
                          )
                        }
                      >
                        x
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ),
      )}
    </div>
  );
}
