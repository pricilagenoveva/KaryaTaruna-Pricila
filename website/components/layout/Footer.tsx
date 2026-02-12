export default function Footer() {
  return (
    <footer className="w-full bg-white border-t border-gray-200 px-20 py-16">
      <div className="max-w-[1400px] mx-auto grid grid-cols-4 gap-8">
        {/* Contact Info */}
        <div className="space-y-4">
          <h3 className="font-semibold text-gray-800">Contact Info</h3>
          <p className="text-gray-600">pricila.genoveva@binus.ac.id</p>
          <p className="text-gray-600">+91 91813 23 2309</p>
          <p className="text-gray-600">Somewhere in the World</p>
        </div>

        {/* Navigation */}
        <div className="space-y-2">
          <h3 className="font-semibold text-gray-800">Navigation</h3>
          <p className="text-gray-600 hover:text-green-600 cursor-pointer">Home</p>
          <p className="text-gray-600 hover:text-green-600 cursor-pointer">Benefits</p>
          <p className="text-gray-600 hover:text-green-600 cursor-pointer">Our Courses</p>
          <p className="text-gray-600 hover:text-green-600 cursor-pointer">Testimonials</p>
          <p className="text-gray-600 hover:text-green-600 cursor-pointer">FAQ</p>
        </div>

        {/* About */}
        <div className="space-y-2">
          <h3 className="font-semibold text-gray-800">About Us</h3>
          <p className="text-gray-600 hover:text-green-600 cursor-pointer">Company</p>
          <p className="text-gray-600 hover:text-green-600 cursor-pointer">Achievements</p>
          <p className="text-gray-600 hover:text-green-600 cursor-pointer">Our Goals</p>
        </div>

        {/* Social */}
        <div className="space-y-2">
          <h3 className="font-semibold text-gray-800">Social Profiles</h3>
          <div className="flex space-x-2">
            <img
              src="https://storage.googleapis.com/codeless-app.appspot.com/uploads%2Fimages%2F0SKIe73JNBMNnSLlT8Jc%2F1e671ff5-9100-4702-98ee-84e0389166de.png"
              alt="Social 1"
              className="w-11 h-11 bg-gray-100 p-2 rounded-md"
            />
            <img
              src="https://storage.googleapis.com/codeless-app.appspot.com/uploads%2Fimages%2F0SKIe73JNBMNnSLlT8Jc%2Fe6cdbe01-0bc9-4152-baef-9a9966257a1e.png"
              alt="Social 2"
              className="w-11 h-11 bg-gray-100 p-2 rounded-md"
            />
            <img
              src="https://storage.googleapis.com/codeless-app.appspot.com/uploads%2Fimages%2F0SKIe73JNBMNnSLlT8Jc%2Fa8dbe404-a330-45c9-96dc-493e464592fb.png"
              alt="Social 3"
              className="w-11 h-11 bg-gray-100 p-2 rounded-md"
            />
          </div>
        </div>
      </div>
    </footer>
  );
}
