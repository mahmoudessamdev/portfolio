import { initializeApp } from "firebase/app"
import NavBar from "./components/NavBar"
import AdminHero from "./components/AdminHero"
const firebaseConfig = {
  apiKey: "AIzaSyD0LlPdLkdJjG28ot1tQXTLlb56lJinaQo",
  authDomain: "portfolio-33c8b.firebaseapp.com",
  projectId: "portfolio-33c8b",
  storageBucket: "portfolio-33c8b.firebasestorage.app",
  messagingSenderId: "213264313696",
  appId: "1:213264313696:web:83f15f1e5ca76276eac205",
  measurementId: "G-VDDTSNBNL0"
}

function Admin() {
  const app = initializeApp(firebaseConfig)
  console.log(app)
  return (
    <div className="min-h-screen flex flex-col lg:flex-row   bg-white dark:bg-gray-900 text-gray-900 dark:text-white">
      <NavBar />
      <AdminHero />
    </div>
  )
}

export default Admin
