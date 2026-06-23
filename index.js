const stepContent = {
    analysis: {
        title: "Story intelligence scan",
        body: "BookForge maps your source material into characters, scenes, themes, genre, timeline, and chapter opportunities."
    },
    mode: {
        title: "Flexible conversion modes",
        body: "Choose Novel, Short Story, Book, Memoir, Biography, Fantasy, Romance, Thriller, or define a custom genre."
    },
    enhance: {
        title: "Enhancement control",
        body: "Select no, light, medium, or heavy enhancement to tune grammar, pacing, dialogue, subplots, world building, and emotional depth."
    },
    output: {
        title: "Publish-ready structure",
        body: "Generate a cover concept, preface, titled chapters, page breaks, summaries, conclusion, and epilogue for editing or export."
    }
};

const stepPanel = document.querySelector("#stepPanel");
const stepButtons = document.querySelectorAll(".step-tab");

stepButtons.forEach((button) => {
    button.addEventListener("click", () => {
        stepButtons.forEach((item) => item.classList.remove("active"));
        button.classList.add("active");

        const content = stepContent[button.dataset.step];
        stepPanel.innerHTML = `<h3>${content.title}</h3><p>${content.body}</p>`;
    });
});
