
const folders = document.querySelectorAll(".folder");

const txtEl = document.getElementById("txtWindow");
const txtTitle = document.getElementById("txtTitle");
const txtContent = document.getElementById("txtContent");

const dirEl = document.getElementById("dirWindow");
const dirTitle = document.getElementById("dirTitle");
const dirContent = document.getElementById("dirContent");

const footer = document.querySelector(".footer");

const langBtn = document.getElementById("languagesBtn");
const frontendBtn = document.getElementById("frontendBtn");
const backendBtn = document.getElementById("backendBtn");
const devopsBtn = document.getElementById("devopsBtn");
const aimlBtn = document.getElementById("aimlBtn");
const dbBtn = document.getElementById("dbBtn");

const langImg = document.querySelectorAll(".lang")
const frontendImg = document.querySelectorAll(".frontend")
const backendImg = document.querySelectorAll(".backend")
const devopsImg = document.querySelectorAll(".devops")
const aimlImg = document.querySelectorAll(".aiml")
const dbImg = document.querySelectorAll(".db")

langBtn.addEventListener("mouseover", () => {
    frontendImg.forEach(img => {
        img.style.opacity = 0.1;
    });
    backendImg.forEach(img => {
        img.style.opacity = 0.1;
    });
    devopsImg.forEach(img => {
        img.style.opacity = 0.1;
    });
    aimlImg.forEach(img => {
        img.style.opacity = 0.1;
    });
    dbImg.forEach(img => {
        img.style.opacity = 0.1;
    });
})

langBtn.addEventListener("mouseout", () => {
    frontendImg.forEach(img => {
        img.style.opacity = 1;
    });
    backendImg.forEach(img => {
        img.style.opacity = 1;
    });
    devopsImg.forEach(img => {
        img.style.opacity = 1;
    });
    aimlImg.forEach(img => {
        img.style.opacity = 1;
    });
    dbImg.forEach(img => {
        img.style.opacity = 1;
    });
})

frontendBtn.addEventListener("mouseover", () => {
    langImg.forEach(img => {
        img.style.opacity = 0.1;
    });
    backendImg.forEach(img => {
        img.style.opacity = 0.1;
    });
    devopsImg.forEach(img => {
        img.style.opacity = 0.1;
    });
    aimlImg.forEach(img => {
        img.style.opacity = 0.1;
    });
    dbImg.forEach(img => {
        img.style.opacity = 0.1;
    });
})

frontendBtn.addEventListener("mouseout", () => {
    langImg.forEach(img => {
        img.style.opacity = 1;
    });
    backendImg.forEach(img => {
        img.style.opacity = 1;
    });
    devopsImg.forEach(img => {
        img.style.opacity = 1;
    });
    aimlImg.forEach(img => {
        img.style.opacity = 1;
    });
    dbImg.forEach(img => {
        img.style.opacity = 1;
    });
})

backendBtn.addEventListener("mouseover", () => {
    langImg.forEach(img => {
        img.style.opacity = 0.1;
    });
    frontendImg.forEach(img => {
        img.style.opacity = 0.1;
    });
    devopsImg.forEach(img => {
        img.style.opacity = 0.1;
    });
    aimlImg.forEach(img => {
        img.style.opacity = 0.1;
    });
    dbImg.forEach(img => {
        img.style.opacity = 0.1;
    });
})

backendBtn.addEventListener("mouseout", () => {
    langImg.forEach(img => {
        img.style.opacity = 1;
    });
    frontendImg.forEach(img => {
        img.style.opacity = 1;
    });
    devopsImg.forEach(img => {
        img.style.opacity = 1;
    });
    aimlImg.forEach(img => {
        img.style.opacity = 1;
    });
    dbImg.forEach(img => {
        img.style.opacity = 1;
    });
})

devopsBtn.addEventListener("mouseover", () => {
    langImg.forEach(img => {
        img.style.opacity = 0.1;
    });
    frontendImg.forEach(img => {
        img.style.opacity = 0.1;
    });
    backendImg.forEach(img => {
        img.style.opacity = 0.1;
    });
    aimlImg.forEach(img => {
        img.style.opacity = 0.1;
    });
    dbImg.forEach(img => {
        img.style.opacity = 0.1;
    });
})

devopsBtn.addEventListener("mouseout", () => {
    langImg.forEach(img => {
        img.style.opacity = 1;
    });
    frontendImg.forEach(img => {
        img.style.opacity = 1;
    });
    backendImg.forEach(img => {
        img.style.opacity = 1;
    });
    aimlImg.forEach(img => {
        img.style.opacity = 1;
    });
    dbImg.forEach(img => {
        img.style.opacity = 1;
    });
})

aimlBtn.addEventListener("mouseover", () => {
    langImg.forEach(img => {
        img.style.opacity = 0.1;
    });
    frontendImg.forEach(img => {
        img.style.opacity = 0.1;
    });
    devopsImg.forEach(img => {
        img.style.opacity = 0.1;
    });
    backendImg.forEach(img => {
        img.style.opacity = 0.1;
    });
    dbImg.forEach(img => {
        img.style.opacity = 0.1;
    });
})

aimlBtn.addEventListener("mouseout", () => {
    langImg.forEach(img => {
        img.style.opacity = 1;
    });
    frontendImg.forEach(img => {
        img.style.opacity = 1;
    });
    devopsImg.forEach(img => {
        img.style.opacity = 1;
    });
    backendImg.forEach(img => {
        img.style.opacity = 1;
    });
    dbImg.forEach(img => {
        img.style.opacity = 1;
    });
})

dbBtn.addEventListener("mouseover", () => {
    langImg.forEach(img => {
        img.style.opacity = 0.1;
    });
    frontendImg.forEach(img => {
        img.style.opacity = 0.1;
    });
    devopsImg.forEach(img => {
        img.style.opacity = 0.1;
    });
    aimlImg.forEach(img => {
        img.style.opacity = 0.1;
    });
    backendImg.forEach(img => {
        img.style.opacity = 0.1;
    });
})

dbBtn.addEventListener("mouseout", () => {
    langImg.forEach(img => {
        img.style.opacity = 1;
    });
    frontendImg.forEach(img => {
        img.style.opacity = 1;
    });
    devopsImg.forEach(img => {
        img.style.opacity = 1;
    });
    aimlImg.forEach(img => {
        img.style.opacity = 1;
    });
    backendImg.forEach(img => {
        img.style.opacity = 1;
    });
})


function openFolder(folderId) {
    console.log(folderId + " Clicked!");
    if (folderId === "meButton") {
        txtTitle.textContent = `I:\\me.txt`;
        txtContent.innerHTML = "Ishaan Gupta;<br><br>CS undergrad;<br>2024-2028;<br><br>Full Stack Dev;<br>Freelancer;<br><br>I like to create;<br>Still trying to figure out how CSS works;<br><br>--> <a href='resume.pdf' target='blank' style='color:rgb(155, 210, 255); text-decoration: none;'>resume</a> <--<br><br>--> <a href='contact' target='blank' style='color:rgb(155, 210, 255); text-decoration: none;'>contact</a> <--";
        txtEl.classList.remove("hidden");
    }
    if (folderId === "skillsButton") {
        dirTitle.textContent = "I:\\skills";
        dirEl.classList.remove("hidden");
    }
    footer.classList.add("hidden");
}

function closeWindow() {
    txtEl.classList.add("hidden");
    dirEl.classList.add("hidden");
    footer.classList.remove("hidden");
}

folders.forEach(folder => {
    let offsetX = 0, offsetY = 0, isDragging = false, startPositionX = 0, startPositionY = 0;

    folder.addEventListener("pointerdown", (e) => {
        isDragging = true;

        offsetX = e.clientX - folder.offsetLeft;
        offsetY = e.clientY - folder.offsetTop;

        folder.setPointerCapture(e.pointerId);
        folder.style.zIndex = 1000;

        startPositionX = folder.offsetLeft;

        startPositionY = folder.offsetTop;
    });

    folder.addEventListener("pointermove", (e) => {
        if (!isDragging) return;

        let newLeft = e.clientX - offsetX;
        let newTop = e.clientY - offsetY;

        const folderWidth = folder.offsetWidth;
        const folderHeight = folder.offsetHeight;

        const maxX = window.innerWidth - folderWidth;
        const maxY = window.innerHeight - folderHeight;

        newLeft = Math.max(0, Math.min(newLeft, maxX));
        newTop = Math.max(0, Math.min(newTop, maxY));

        folder.style.left = newLeft + "px";
        folder.style.top = newTop + "px";
    });

    folder.addEventListener("pointerup", (e) => {
        if (!isDragging) return;

        isDragging = false;
        folder.releasePointerCapture(e.pointerId);
        folder.style.zIndex = 1;

        const leftVW = (folder.offsetLeft / window.innerWidth) * 100;
        const topVH = (folder.offsetTop / window.innerHeight) * 100;

        folder.style.left = leftVW + "vw";
        folder.style.top = topVH + "vh";

        if (Math.abs(folder.offsetLeft - startPositionX) <= 1 && Math.abs(folder.offsetTop - startPositionY) <= 1) {
            openFolder(folder.id);
        }
    });
});

function clampAllFolders() {
    const folders = document.querySelectorAll(".folder");

    folders.forEach(folder => {
        let left = folder.offsetLeft;
        let top = folder.offsetTop;

        const folderWidth = folder.offsetWidth;
        const folderHeight = folder.offsetHeight;

        const maxX = window.innerWidth - folderWidth;
        const maxY = window.innerHeight - folderHeight;

        left = Math.max(0, Math.min(left, maxX));
        top = Math.max(0, Math.min(top, maxY));

        const rect = folder.getBoundingClientRect();

        if (rect.left === 0 && rect.top === 0 && !isDragging) return;

        const leftVW = (rect.left / window.innerWidth) * 100;
        const topVH = (rect.top / window.innerHeight) * 100;

        folder.style.left = leftVW + "vw";
        folder.style.top = topVH + "vh";
    });
}

window.addEventListener("resize", clampAllFolders);


