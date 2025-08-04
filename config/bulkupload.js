import { collection, doc, setDoc } from "firebase/firestore";
import { carouselImages } from "../store/restaurants";
import { db } from "./firebaseConfig";

const restaurantData = carouselImages;

const uploadData = async () => {
  try {
    for (let i = 0; i < restaurantData.length; i++) {
      const restaurants = restaurantData[i];
      const docRef = doc(collection(db, "carousel"), `carousel_${i + 1}`);
      await setDoc(docRef, restaurants);
    }
    console.log("Data uploaded");
  } catch (e) {
    console.log("Error uploading data", e);
  }
};

export default uploadData;