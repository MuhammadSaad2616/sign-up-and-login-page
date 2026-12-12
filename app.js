import { getAuth, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup } from "./firebaseConfig.js";

const auth = getAuth();

const googleProvider = new GoogleAuthProvider();

onAuthStateChanged(auth, (user) => {
    if (user) {

        console.log("user logged in")
        console.log(user)
        window.location.replace("dashboard.html")  /// dashboard page
    } else {
        console.log("user not logged in");
    }
});


let signinUser = async () => {
    try {
        const email = document.querySelector("#email").value;
        const password = document.querySelector("#password").value;

        await signInWithEmailAndPassword(auth, email, password)
            .then((userCredential) => {
                // Signed in
                const user = userCredential.user;
                console.log("login successfully => ", user);
            });

    } catch (error) {
        console.error(error);
        alert(error.message);
    }
}


/// Google SignIn
let googleSignIn = async () => {
    try {
        await signInWithPopup(auth, googleProvider)
            .then((result) => {
                const user = result.user;
                console.log("google login successfully => ", user);
            })

    } catch (error) {
        console.error(error)
    }
}


document.querySelector("#siginUser-btn").addEventListener("click", () => signinUser())
document.querySelector("#siginGoogle-btn").addEventListener("click", () => googleSignIn())
