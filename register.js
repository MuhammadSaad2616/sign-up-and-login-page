import { getAuth, createUserWithEmailAndPassword, onAuthStateChanged, signOut } from "./firebaseConfig.js";

const auth = getAuth();
let isRegisterState = false;


onAuthStateChanged(auth, (user) => {   /// observe
    if (user) {

        console.log("user logged in")
        console.log(user)

        if (!isRegisterState) {

            window.location.replace("dashboard.html")  /// dashboard page
        }

    } else {
        console.log("user not logged in");
    }
});


let registerUser = async () => {
    try {
        const email = document.querySelector("#email").value;
        const password = document.querySelector("#password").value;

        isRegisterState = true;

        /// new account create
        await createUserWithEmailAndPassword(auth, email, password)
            .then(async (userCredential) => {
                const user = userCredential.user;
                console.log("user successfully created => ", user);

                /// register ke baad user auto login ho jata ha, isliye sign out kr ke login page par bhejna ha
                await signOut(auth);

                isRegisterState = false;

                /// navigate to login
                window.location.replace("index.html")  /// login page
            });

    } catch (error) {
        isRegisterState = false;
        console.error(error);
        alert(error.message);
    }
}

document.querySelector("#createUser-btn").addEventListener("click", () => registerUser());
