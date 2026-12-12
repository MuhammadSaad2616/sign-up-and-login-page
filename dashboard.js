import { getAuth, onAuthStateChanged, signOut } from "./firebaseConfig.js";

const auth = getAuth();

onAuthStateChanged(auth, (user) => {
  if (user) {

    console.log("user logged in")
    console.log(user);
  } else {
    console.log("user not logged in");
    window.location.replace("index.html")  /// login page
  }
});


///// logout user
let logoutUser = async () => {
  try {
    await signOut(auth).then(() => {
      // Sign-out successful.
      console.log("successfully sign out")
      window.location.replace("index.html")  /// login page
    })
  } catch (error) {
    console.error(error)
  }
}


document.querySelector("#logout-btn").addEventListener("click", () => { logoutUser() })
