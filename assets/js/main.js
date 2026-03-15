const STUDENT_PROFILE = {
  name: "Othman El Koutaibi",
  title: "Étudiant en Marketing Digital et Expérience Utilisateur",
  location: "Dakhla, Maroc",
  phone: "06 05 01 05 32",
  email: "othmanelkoutaibi50@gmail.com",
  github: "https://github.com/othmaneelkoutaibi650-eng",
  linkedin: "https://www.linkedin.com/in/othman-elkoutaibi-48a54b3b7/"
};

document.addEventListener('DOMContentLoaded', () => {
    // Populate Profile Names
    document.querySelectorAll('.profile-name').forEach(el => {
        el.textContent = STUDENT_PROFILE.name;
    });

    // Populate Titles
    document.querySelectorAll('.profile-title').forEach(el => {
        el.textContent = STUDENT_PROFILE.title;
    });

    // Populate Emails and Links
    document.querySelectorAll('.profile-email').forEach(el => {
        el.textContent = STUDENT_PROFILE.email;
        if(el.tagName === 'A') {
            el.href = `mailto:${STUDENT_PROFILE.email}`;
        }
    });

    document.querySelectorAll('.profile-github').forEach(el => {
        el.href = STUDENT_PROFILE.github;
    });

    document.querySelectorAll('.profile-linkedin').forEach(el => {
        el.href = STUDENT_PROFILE.linkedin;
    });
});
