/* =========================================================
   FOR MY JAANUU ♡
   COMPLETE WEBSITE JAVASCRIPT
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================================
       ⚙️ SETTINGS
    ===================================================== */

    // Testing ke time true kar sakte ho.
    // Final GitHub website ke liye FALSE rakho.
    const TEST_MODE = false;

    const BIRTHDAY_DATE = new Date("2026-12-28T00:00:00+05:30");


    /* =====================================================
       ELEMENTS
    ===================================================== */

    const bgMusic = document.getElementById("bgMusic");
    const musicToggle = document.getElementById("musicToggle");
    const playButton = document.getElementById("playButton");
    const musicProgress = document.getElementById("musicProgress");
    const musicTime = document.getElementById("musicTime");

    const enterButton = document.getElementById("enterButton");

    const countdownMessage =
        document.getElementById("countdownMessage");

    const modal =
        document.getElementById("modal");

    const modalBackdrop =
        document.getElementById("modalBackdrop");

    const modalClose =
        document.getElementById("modalClose");

    const modalIcon =
        document.getElementById("modalIcon");

    const modalLabel =
        document.getElementById("modalLabel");

    const modalTitle =
        document.getElementById("modalTitle");

    const modalContent =
        document.getElementById("modalContent");

    const modalAction =
        document.getElementById("modalAction");

    const giftGrid =
        document.getElementById("giftGrid");

    const progressText =
        document.getElementById("progressText");

    const progressFill =
        document.getElementById("progressFill");

    const birthdayOverlay =
        document.getElementById("birthdayOverlay");

    const birthdayButton =
        document.getElementById("birthdayButton");

    const confetti =
        document.getElementById("confetti");


    /* =====================================================
       💌 17 LITTLE THINGS
       ✍️ YAHAN APNE MESSAGES BHI CHANGE KAR SAKTE HO
    ===================================================== */

    const thingsData = {

        1: {
            icon: "😊",
            title: "Your smile",
            text: `
                Aapki smile honestly meri favourite cheezon mein se ek hai.
                Pata nahi kaise, but aap smile karti ho toh mera mood bhi
                automatically better ho jaata hai. 🥺❤️
            `
        },

        2: {
            icon: "🥺",
            title: "Your cute side",
            text: `
                Aapka ye cute wala side alag hi level ka hai.
                Aur jab aap bina kisi reason ke cute harkatein karti ho...
                bas phir mera kya hi hai. 😭💗
            `
        },

        3: {
            icon: "🫶",
            title: "Your little habits",
            text: `
                Aapki choti choti habits bhi mujhe yaad reh jaati hain.
                Shayad aapko normal lagti hain,
                but mere liye wahi little things special hain.
            `
        },

        4: {
            icon: "😂",
            title: "Your laugh",
            text: `
                Aap jab genuinely hasti ho na,
                woh moment mujhe bohot accha lagta hai.
                Bas aise hi hasti rehna meri jaanuu. ❤️
            `
        },

        5: {
            icon: "🫂",
            title: "The way you care",
            text: `
                Aap jis tarah care karti ho,
                woh mere liye bohot matter karta hai.
                Thank you for all those little moments, babuuu.
            `
        },

        6: {
            icon: "🎧",
            title: "Your voice",
            text: `
                Aapki voice sunna bhi somehow comfort jaisa feel hota hai.
                Chahe random baat ho ya koi silly si story,
                mujhe sunna accha lagta hai. 💗
            `
        },

        7: {
            icon: "💬",
            title: "Your random talks",
            text: `
                Hamari random conversations ka koi comparison hi nahi.
                Kabhi serious, kabhi stupid,
                kabhi bilkul random...
                but somehow sab favourite ban jaata hai. 😭
            `
        },

        8: {
            icon: "😤",
            title: "Your cute anger",
            text: `
                Haan ji, ye bhi favourite hai.
                Aapka cute sa gussa dekh ke kabhi kabhi
                bas smile aa jaati hai. 😂❤️
            `
        },

        9: {
            icon: "💗",
            title: "Your heart",
            text: `
                Aapka heart genuinely bohot special hai.
                Aap jis tarah feel karti ho aur care karti ho,
                woh cheez mujhe bohot precious lagti hai.
            `
        },

        10: {
            icon: "✨",
            title: "You make me smile",
            text: `
                Kabhi kabhi bina kuch special kiye bhi
                aap bas ek message karke mera mood change kar deti ho.
                That's your magic, meri jaanuu. ❤️
            `
        },

        11: {
            icon: "🌷",
            title: "Your kindness",
            text: `
                Aapki kindness aur softness bohot beautiful hai.
                Never lose that part of yourself.
            `
        },

        12: {
            icon: "🤭",
            title: "Your silly side",
            text: `
                Aapka silly side toh alag hi favourite hai.
                Aur honestly,
                isi wajah se toh moments aur bhi memorable ban jaate hain. 😭
            `
        },

        13: {
            icon: "🏡",
            title: "Your presence",
            text: `
                Sometimes kuch bolna bhi zaroori nahi hota.
                Bas aapka hona hi enough hota hai.
            `
        },

        14: {
            icon: "🧸",
            title: "Your babu moments",
            text: `
                Jab aap full babu mode mein hoti ho...
                meri betuuu ban jaati ho...
                tab bas ek hi thought hota hai:
                kitni cute hai yaar. 😭💗
            `
        },

        15: {
            icon: "🌸",
            title: "The way you are",
            text: `
                Mujhe aapko kisi aur jaisa dekhna hi nahi hai.
                Aap jaisi ho,
                waise hi meri favourite ho.
            `
        },

        16: {
            icon: "❤️",
            title: "Just being you",
            text: `
                Aapko kuch prove karne ki zaroorat nahi.
                Just being you is already enough.
                Always remember that, babuuu.
            `
        },

        17: {
            icon: "🎂",
            title: "Because you're my jaanuu",
            text: `
                Aur finally number 17...

                Kyunki aap meri jaanuu ho.
                Simple.

                17 reasons likh sakta hoon,
                170 bhi likh sakta hoon,
                but aap mere liye special kyun ho
                uska proper answer shayad kabhi complete na ho. ❤️

                Happy 17th, meri jaanuu.
                I love you sooo sooo muchhh. 🥺💗
            `
        }
    };


    /* =====================================================
       💌 OPEN WHEN LETTERS
       ✍️ PERSONAL MESSAGE YAHAN EDIT KAR SAKTE HO
    ===================================================== */

    const letterData = {

        sad: {
            icon: "🥺",
            label: "OPEN WHEN YOU'RE SAD",
            title: "Come here babuuu 🫂",
            text: `
                Agar aap sad ho,
                toh pehle ek deep breath lo.

                Har cheez ko ek saath solve karna zaroori nahi hai.
                Thoda rest karo, paani piyo,
                aur yaad rakho ki bad days bhi pass ho jaate hain.

                Aur haan...

                <strong>
                    main hoon.
                </strong>

                Aapko kabhi bhi sab kuch akela handle karne ki
                zaroorat nahi hai. ❤️
            `
        },

        miss: {
            icon: "🫂",
            label: "OPEN WHEN YOU MISS ME",
            title: "Awww meri jaanuu 🥺",
            text: `
                Agar aap mujhe miss kar rahi ho,
                toh ye imagine karo ki main aapko ek
                big sa virtual hug de raha hoon. 🫂

                Aur haan,
                zyada miss mat karna warna main bhi miss karunga. 😭❤️

                Jaldi se smile karo meri betuuu.
            `
        },

        smile: {
            icon: "💗",
            label: "OPEN WHEN YOU NEED A SMILE",
            title: "Smile pleaseee 😭",
            text: `
                Oyee meri jaanuu...

                Ye website khol ke bhi agar aap smile nahi kar rahi,
                toh officially mujhe complain karni padegi. 😭😂

                Ab ek proper smile do.

                Haan wahi.

                Perfect. ❤️
            `
        },

        night: {
            icon: "🌙",
            label: "OPEN WHEN YOU CAN'T SLEEP",
            title: "Late night babuuu 🌙",
            text: `
                Agar raat ko neend nahi aa rahi,
                toh phone thoda side mein rakho,
                comfortable ho jao,
                aur bas relax karo.

                Kal ek naya day hoga.

                Ab aankhein band karo,
                slow breath lo...

                Goodnight meri jaanuu. 🌙💗
            `
        }
    };


    /* =====================================================
       🎁 17 GIFTS
    ===================================================== */

    const giftData = [

        {
            number: 1,
            date: "2026-12-15T00:00:00+05:30",
            icon: "💌",
            title: "A Little Letter",
            description: "A tiny message to start your birthday journey.",
            label: "DAY 1",
            content: `
                <p>
                    Welcome to your 17-day birthday journey, meri jaanuu. ❤️
                </p>

                <p>
                    Ye sirf ek website nahi hai.
                    Isme thoda sa time,
                    bohot saara pagalpan,
                    aur aapke liye bohot saara pyaar hai. 🥺
                </p>

                <p>
                    Abhi toh sirf shuruaat hai...
                </p>
            `
        },

        {
            number: 2,
            date: "2026-12-16T00:00:00+05:30",
            icon: "🌷",
            title: "17 Things",
            description: "A few reasons you're my favourite.",
            label: "DAY 2",
            content: `
                <p>
                    Aaj ka gift hai ek reminder...
                </p>

                <p>
                    Aapke andar bohot saari choti choti
                    cheezein hain jo mujhe smile karwati hain.
                </p>

                <p>
                    Upar wale <strong>17 Things</strong> mein
                    kuch of my favourites hain. 💗
                </p>
            `
        },

        {
            number: 3,
            date: "2026-12-17T00:00:00+05:30",
            icon: "📸",
            title: "Memory Day",
            description: "Our little moments deserve a place.",
            label: "DAY 3",
            content: `
                <p>
                    Kuch memories simple hoti hain,
                    but unka feeling bohot special hota hai.
                </p>

                <p>
                    Aaj ka gift hai unhi little moments ke naam. 📸
                </p>

                <p>
                    Memories section mein jao aur
                    apni favourite photos ke saath stories add karna. ❤️
                </p>
            `
        },

        {
            number: 4,
            date: "2026-12-18T00:00:00+05:30",
            icon: "🎧",
            title: "Our Song",
            description: "A song for the moments you miss me.",
            label: "DAY 4",
            content: `
                <p>
                    Kabhi meri yaad aaye,
                    headphones lagana,
                    aur ye song play kar dena. 🎧
                </p>

                <p>
                    Maybe thoda sa comfort mile. ❤️
                </p>
            `
        },

        {
            number: 5,
            date: "2026-12-19T00:00:00+05:30",
            icon: "🧸",
            title: "Babu Gift",
            description: "Because my betuuu deserves one.",
            label: "DAY 5",
            content: `
                <p>
                    Officially announcing:
                </p>

                <p>
                    Aaj ka din meri <strong>betuuu</strong> ke naam. 🧸
                </p>

                <p>
                    No serious talks.
                    Bas cute rehna allowed hai. 😭💗
                </p>
            `
        },

        {
            number: 6,
            date: "2026-12-20T00:00:00+05:30",
            icon: "🫂",
            title: "Virtual Hug",
            description: "One huge hug whenever you need it.",
            label: "DAY 6",
            content: `
                <p>
                    Aapko ek emergency virtual hug mil raha hai.
                </p>

                <p class="big-emoji">
                    🫂🫂🫂
                </p>

                <p>
                    Save it for whenever you need one.
                </p>
            `
        },

        {
            number: 7,
            date: "2026-12-21T00:00:00+05:30",
            icon: "✨",
            title: "Halfway Surprise",
            description: "We're getting closer...",
            label: "DAY 7",
            content: `
                <p>
                    7 days complete hone wale hain...
                </p>

                <p>
                    Aur birthday ab officially
                    bohot close aa raha hai. 👀🎂
                </p>

                <p>
                    But trust me,
                    best parts abhi baaki hain. ❤️
                </p>
            `
        },

        {
            number: 8,
            date: "2026-12-22T00:00:00+05:30",
            icon: "🌙",
            title: "Late Night Letter",
            description: "For those random midnight thoughts.",
            label: "DAY 8",
            content: `
                <p>
                    Raat ke time thoughts thode zyada loud ho jaate hain.
                </p>

                <p>
                    Isliye aaj ka reminder:
                    aap deserve karti ho peace,
                    happiness,
                    aur lots of good moments. 🌙
                </p>
            `
        },

        {
            number: 9,
            date: "2026-12-23T00:00:00+05:30",
            icon: "💗",
            title: "Little Reminder",
            description: "Never forget how special you are.",
            label: "DAY 9",
            content: `
                <p>
                    Aapko shayad realize nahi hota,
                    but you matter a lot.
                </p>

                <p>
                    Please kabhi khud ko underestimate mat karna.
                    Aap bohot special ho. ❤️
                </p>
            `
        },

        {
            number: 10,
            date: "2026-12-24T00:00:00+05:30",
            icon: "🎄",
            title: "Christmas-ish Surprise",
            description: "A tiny festive surprise.",
            label: "DAY 10",
            content: `
                <p>
                    Christmas ke aas paas ka ye little gift
                    meri favourite person ke liye. 🎄
                </p>

                <p>
                    Bas thoda extra happiness,
                    thoda extra smile,
                    aur thoda extra pyaar. 💗
                </p>
            `
        },

        {
            number: 11,
            date: "2026-12-25T00:00:00+05:30",
            icon: "🎀",
            title: "For My Cutu",
            description: "A little something for my cutuuu.",
            label: "DAY 11",
            content: `
                <p>
                    Meri cutuuu ke liye ek simple sa reminder:
                </p>

                <p>
                    Aap jaisi ho,
                    waise hi perfect ho for this little world. 🎀
                </p>
            `
        },

        {
            number: 12,
            date: "2026-12-26T00:00:00+05:30",
            icon: "💫",
            title: "Almost There",
            description: "Only two days before the big day.",
            label: "DAY 12",
            content: `
                <p>
                    Ab countdown seriously real ho gaya. 😭
                </p>

                <p>
                    Birthday is almost here...
                </p>

                <p>
                    Bas thoda aur wait,
                    babuuu. 🎂💗
                </p>
            `
        },

        {
            number: 13,
            date: "2026-12-27T00:00:00+05:30",
            icon: "🥺",
            title: "One More Sleep",
            description: "Tomorrow is your day.",
            label: "DAY 13",
            content: `
                <p>
                    Kal birthday hai...
                </p>

                <p>
                    Matlab literally
                    <strong>ONE MORE SLEEP.</strong> 😭🎂
                </p>

                <p>
                    Aaj bas excitement hai.
                </p>
            `
        },

        {
            number: 14,
            date: "2026-12-27T12:00:00+05:30",
            icon: "💐",
            title: "Birthday Eve",
            description: "The final countdown begins.",
            label: "DAY 14",
            content: `
                <p>
                    Birthday eve officially started. 💐
                </p>

                <p>
                    Ab toh excitement control karna
                    almost impossible hai. 😭
                </p>
            `
        },

        {
            number: 15,
            date: "2026-12-27T18:00:00+05:30",
            icon: "🎂",
            title: "6 Hours",
            description: "Just a few hours left.",
            label: "DAY 15",
            content: `
                <p>
                    Sirf kuch hours aur...
                </p>

                <p>
                    Phir meri jaanuu ka 17th birthday. 🎂❤️
                </p>
            `
        },

        {
            number: 16,
            date: "2026-12-27T23:00:00+05:30",
            icon: "⏰",
            title: "One Hour",
            description: "The biggest surprise is almost here.",
            label: "DAY 16",
            content: `
                <p>
                    ONE HOUR LEFT. 😭
                </p>

                <p>
                    Ab bas countdown dekhte rehna.
                </p>

                <p>
                    12:00 AM pe kuch special hai... 👀🎁
                </p>
            `
        },

        {
            number: 17,
            date: "2026-12-28T00:00:00+05:30",
            icon: "🎁",
            title: "The Biggest Surprise",
            description: "Happy 17th Birthday, meri jaanuu.",
            label: "FINAL GIFT",
            content: `
                <p>
                    <strong>HAPPY 17TH BIRTHDAY MERI JAANUUUU ❤️🎂</strong>
                </p>

                <p>
                    My babuuu is finally 17. 😭
                </p>

                <p>
                    I hope aapka ye new year
                    bohot saari happiness,
                    smiles,
                    good memories
                    aur beautiful moments lekar aaye.
                </p>

                <p>
                    I am always there for you.
                </p>

                <p>
                    I love you sooo sooo muchhh
                    meri jaanuuuu.
                    Mwahhh meri betuuu. 🥺💗
                </p>
            `
        }

    ];


    /* =====================================================
       🎁 GIFT SYSTEM
    ===================================================== */

    function isGiftUnlocked(gift) {

        if (TEST_MODE) {
            return true;
        }

        return new Date() >= new Date(gift.date);
    }


    function getUnlockedGiftCount() {

        return giftData.filter(
            gift => isGiftUnlocked(gift)
        ).length;
    }


    function renderGifts() {

        giftGrid.innerHTML = "";

        giftData.forEach(gift => {

            const unlocked =
                isGiftUnlocked(gift);

            const card =
                document.createElement("article");

            card.className =
                "gift-card " +
                (unlocked
                    ? "unlocked"
                    : "locked");

            if (gift.number === 17) {
                card.classList.add("final-gift");
            }

            const date =
                new Date(gift.date);

            const dateText =
                date.toLocaleDateString(
                    "en-IN",
                    {
                        day: "numeric",
                        month: "short"
                    }
                );

            card.innerHTML = `

                <div class="gift-top">

                    <span class="gift-number">
                        ${String(gift.number).padStart(2, "0")}
                    </span>

                    <span class="gift-status">
                        ${
                            unlocked
                                ? "UNLOCKED"
                                : dateText
                        }
                    </span>

                </div>

                <div class="gift-icon">
                    ${unlocked ? gift.icon : "🔒"}
                </div>

                <div>

                    <h3>
                        ${gift.title}
                    </h3>

                    <p style="
                        margin-top:8px;
                        color:#887181;
                        font-size:11px;
                        line-height:1.6;
                    ">
                        ${unlocked
                            ? gift.description
                            : `Unlocks ${dateText}`
                        }
                    </p>

                    <button
                        class="gift-button"
                        ${unlocked ? "" : "disabled"}
                        data-gift="${gift.number}"
                    >
                        ${
                            unlocked
                                ? "Open gift ♡"
                                : "Locked 🔒"
                        }
                    </button>

                </div>
            `;

            giftGrid.appendChild(card);
        });

        updateGiftProgress();
    }


    function updateGiftProgress() {

        const count =
            getUnlockedGiftCount();

        progressText.textContent =
            `${count} / 17`;

        const percentage =
            (count / 17) * 100;

        progressFill.style.width =
            `${percentage}%`;
    }


    /* =====================================================
       🎁 GIFT CLICK
    ===================================================== */

    giftGrid.addEventListener(
        "click",
        event => {

            const button =
                event.target.closest(
                    ".gift-button"
                );

            if (!button) return;

            const number =
                Number(
                    button.dataset.gift
                );

            const gift =
                giftData.find(
                    item =>
                        item.number === number
                );

            if (!gift) return;

            if (!isGiftUnlocked(gift)) {
                return;
            }

            openModal({
                icon: gift.icon,
                label: gift.label,
                title: gift.title,
                content: gift.content,
                button: "Okayyy babuuu ❤️"
            });

            createHeartBurst();
        }
    );


    /* =====================================================
       💌 MODAL
    ===================================================== */

    function openModal({
        icon = "💗",
        label = "FOR YOU",
        title = "My Jaanuu",
        content = "",
        button = "Okayyy babuuu ❤️"
    }) {

        modalIcon.textContent =
            icon;

        modalLabel.textContent =
            label;

        modalTitle.textContent =
            title;

        modalContent.innerHTML =
            content;

        modalAction.textContent =
            button;

        modal.classList.add("active");

        document.body.classList.add(
            "modal-open"
        );
    }


    function closeModal() {

        modal.classList.remove(
            "active"
        );

        document.body.classList.remove(
            "modal-open"
        );
    }


    modalClose.addEventListener(
        "click",
        closeModal
    );

    modalBackdrop.addEventListener(
        "click",
        closeModal
    );

    modalAction.addEventListener(
        "click",
        closeModal
    );


    document.addEventListener(
        "keydown",
        event => {

            if (
                event.key === "Escape" &&
                modal.classList.contains("active")
            ) {
                closeModal();
            }

        }
    );


    /* =====================================================
       💗 17 THINGS CLICK
    ===================================================== */

    document
        .querySelectorAll(".thing-card")
        .forEach(card => {

            card.addEventListener(
                "click",
                () => {

                    const number =
                        Number(
                            card.dataset.thing
                        );

                    const thing =
                        thingsData[number];

                    if (!thing) return;

                    openModal({
                        icon: thing.icon,
                        label: `REASON ${String(number).padStart(2, "0")}`,
                        title: thing.title,
                        content: `<p>${thing.text}</p>`,
                        button: "Awww okayyy ❤️"
                    });

                    createHeartBurst();
                }
            );

        });


    /* =====================================================
       💌 OPEN WHEN LETTERS
    ===================================================== */

    document
        .querySelectorAll(".open-when-card")
        .forEach(card => {

            card.addEventListener(
                "click",
                () => {

                    const type =
                        card.dataset.letter;

                    const letter =
                        letterData[type];

                    if (!letter) return;

                    openModal({
                        icon: letter.icon,
                        label: letter.label,
                        title: letter.title,
                        content: `
                            <p>
                                ${letter.text}
                            </p>
                        `,
                        button: "I feel better now ♡"
                    });

                    createHeartBurst();
                }
            );

        });


    /* =====================================================
       ⏳ COUNTDOWN
    ===================================================== */

    function updateCountdown() {

        const now =
            new Date();

        const difference =
            BIRTHDAY_DATE - now;

        const daysElement =
            document.getElementById("days");

        const hoursElement =
            document.getElementById("hours");

        const minutesElement =
            document.getElementById("minutes");

        const secondsElement =
            document.getElementById("seconds");


        if (difference <= 0) {

            daysElement.textContent = "00";
            hoursElement.textContent = "00";
            minutesElement.textContent = "00";
            secondsElement.textContent = "00";

            countdownMessage.textContent =
                "IT'S YOUR DAYYYYY 🎂❤️";

            return;
        }


        const days =
            Math.floor(
                difference /
                (1000 * 60 * 60 * 24)
            );

        const hours =
            Math.floor(
                (difference /
                    (1000 * 60 * 60)) % 24
            );

        const minutes =
            Math.floor(
                (difference /
                    (1000 * 60)) % 60
            );

        const seconds =
            Math.floor(
                (difference / 1000) % 60
            );


        daysElement.textContent =
            String(days).padStart(2, "0");

        hoursElement.textContent =
            String(hours).padStart(2, "0");

        minutesElement.textContent =
            String(minutes).padStart(2, "0");

        secondsElement.textContent =
            String(seconds).padStart(2, "0");
    }


    updateCountdown();

    setInterval(
        updateCountdown,
        1000
    );


    /* =====================================================
       🎁 GIFT REFRESH
       Important for midnight unlocks
    ===================================================== */

    renderGifts();

    setInterval(
        renderGifts,
        1000
    );


    /* =====================================================
       🎵 MUSIC
    ===================================================== */

    function toggleMusic() {

        if (!bgMusic) return;

        if (bgMusic.paused) {

            bgMusic
                .play()
                .then(() => {

                    updateMusicUI(true);

                })
                .catch(() => {

                    alert(
                        "Music start karne ke liye ek baar screen par click karke phir 🎵 button dabao ❤️"
                    );

                });

        } else {

            bgMusic.pause();

            updateMusicUI(false);
        }
    }


    function updateMusicUI(isPlaying) {

        musicToggle.classList.toggle(
            "playing",
            isPlaying
        );

        musicToggle.textContent =
            isPlaying
                ? "⏸️"
                : "🎵";

        playButton.textContent =
            isPlaying
                ? "❚❚"
                : "▶";

        const musicCard =
            document.querySelector(
                ".music-player-card"
            );

        if (musicCard) {

            musicCard.classList.toggle(
                "playing",
                isPlaying
            );

        }
    }


    musicToggle.addEventListener(
        "click",
        toggleMusic
    );

    playButton.addEventListener(
        "click",
        toggleMusic
    );


    bgMusic.addEventListener(
        "timeupdate",
        () => {

            if (
                !bgMusic.duration ||
                isNaN(bgMusic.duration)
            ) {
                return;
            }

            const percentage =
                (bgMusic.currentTime /
                    bgMusic.duration) *
                100;

            musicProgress.style.width =
                `${percentage}%`;

            musicTime.textContent =
                formatTime(
                    bgMusic.currentTime
                );
        }
    );


    bgMusic.addEventListener(
        "ended",
        () => {

            updateMusicUI(false);

        }
    );


    function formatTime(seconds) {

        const mins =
            Math.floor(
                seconds / 60
            );

        const secs =
            Math.floor(
                seconds % 60
            );

        return `${mins}:${String(secs).padStart(2, "0")}`;
    }


    /* =====================================================
       🎵 CLICK MUSIC PROGRESS
    ===================================================== */

    const musicTrack =
        document.querySelector(
            ".music-track"
        );

    musicTrack.addEventListener(
        "click",
        event => {

            if (!bgMusic.duration) return;

            const rect =
                musicTrack.getBoundingClientRect();

            const clickPosition =
                event.clientX -
                rect.left;

            const percentage =
                clickPosition /
                rect.width;

            bgMusic.currentTime =
                percentage *
                bgMusic.duration;
        }
    );


    /* =====================================================
       👉 ENTER BUTTON
    ===================================================== */

    enterButton.addEventListener(
        "click",
        () => {

            document
                .getElementById("loveNote")
                .scrollIntoView({
                    behavior: "smooth"
                });

            createHeartBurst();

        }
    );


    /* =====================================================
       💗 FLOATING HEARTS
    ===================================================== */

    const heartsContainer =
        document.getElementById(
            "floatingHearts"
        );


    function createFloatingHeart() {

        if (!heartsContainer) return;

        const heart =
            document.createElement("span");

        heart.className =
            "floating-heart";

        const hearts = [
            "♡",
            "♥",
            "❤",
            "💗",
            "💖"
        ];

        heart.textContent =
            hearts[
                Math.floor(
                    Math.random() *
                    hearts.length
                )
            ];

        heart.style.left =
            `${Math.random() * 100}%`;

        heart.style.fontSize =
            `${12 + Math.random() * 20}px`;

        heart.style.animationDuration =
            `${5 + Math.random() * 4}s`;

        heartsContainer.appendChild(
            heart
        );

        setTimeout(
            () => heart.remove(),
            10000
        );
    }


    setInterval(
        createFloatingHeart,
        1200
    );


    function createHeartBurst() {

        for (
            let i = 0;
            i < 10;
            i++
        ) {

            setTimeout(
                createFloatingHeart,
                i * 80
            );
        }
    }


    /* =====================================================
       🎂 BIRTHDAY OVERLAY
    ===================================================== */

    let birthdayShown =
        false;


    function checkBirthday() {

        if (TEST_MODE) {

            return;
        }

        const now =
            new Date();

        if (
            now >= BIRTHDAY_DATE &&
            !birthdayShown
        ) {

            showBirthdayOverlay();

        }
    }


    function showBirthdayOverlay() {

        birthdayShown = true;

        birthdayOverlay.classList.add(
            "active"
        );

        createConfetti();

        createHeartBurst();

        try {

            if (
                bgMusic &&
                bgMusic.paused
            ) {

                bgMusic.play()
                    .then(() => {
                        updateMusicUI(true);
                    })
                    .catch(() => {});

            }

        } catch (error) {}

    }


    setInterval(
        checkBirthday,
        1000
    );


    /* =====================================================
       🎉 CONFETTI
    ===================================================== */

    function createConfetti() {

        confetti.innerHTML = "";

        for (
            let i = 0;
            i < 100;
            i++
        ) {

            const piece =
                document.createElement(
                    "span"
                );

            piece.className =
                "confetti-piece";

            piece.style.left =
                `${Math.random() * 100}%`;

            piece.style.animationDelay =
                `${Math.random() * 2}s`;

            piece.style.setProperty(
                "--duration",
                `${3 + Math.random() * 4}s`
            );

            piece.style.transform =
                `rotate(${Math.random() * 360}deg)`;

            piece.style.background =
                [
                    "#ff6fae",
                    "#8d72df",
                    "#ffd166",
                    "#7bdff2",
                    "#ff9f9f"
                ][
                    Math.floor(
                        Math.random() * 5
                    )
                ];

            confetti.appendChild(
                piece
            );
        }
    }


    /* =====================================================
       🎁 FINAL BIRTHDAY BUTTON
    ===================================================== */

    birthdayButton.addEventListener(
        "click",
        () => {

            birthdayOverlay.classList.remove(
                "active"
            );

            document
                .getElementById("gifts")
                .scrollIntoView({
                    behavior: "smooth"
                });

            setTimeout(
                () => {

                    const finalGift =
                        giftData.find(
                            gift =>
                                gift.number === 17
                        );

                    openModal({
                        icon: finalGift.icon,
                        label: finalGift.label,
                        title: finalGift.title,
                        content: finalGift.content,
                        button: "Happy Birthdayyy ❤️"
                    });

                    createHeartBurst();

                },
                900
            );
        }
    );


    /* =====================================================
       🖱️ NAVBAR ACTIVE FEEL
    ===================================================== */

    document
        .querySelectorAll(".navbar a")
        .forEach(link => {

            link.addEventListener(
                "click",
                () => {

                    createHeartBurst();

                }
            );

        });


    /* =====================================================
       🧡 PREVENT EMPTY IMAGE LOOK
       If a photo doesn't exist, show a nice fallback.
    ===================================================== */

    document
        .querySelectorAll("img")
        .forEach(img => {

            img.addEventListener(
                "error",
                () => {

                    img.style.display =
                        "none";

                    const parent =
                        img.parentElement;

                    if (
                        parent &&
                        !parent.querySelector(
                            ".image-fallback"
                        )
                    ) {

                        const fallback =
                            document.createElement(
                                "div"
                            );

                        fallback.className =
                            "image-fallback";

                        fallback.style.cssText = `
                            width:100%;
                            height:100%;
                            min-height:220px;
                            display:flex;
                            align-items:center;
                            justify-content:center;
                            background:linear-gradient(135deg,#ffe1ed,#e8ddff);
                            color:#ec4d91;
                            font-size:40px;
                        `;

                        fallback.textContent =
                            "♡";

                        parent.appendChild(
                            fallback
                        );
                    }

                }
            );

        });


    /* =====================================================
       🌸 INITIAL HEARTS
    ===================================================== */

    setTimeout(
        createHeartBurst,
        800
    );


    /* =====================================================
       🚀 INITIALIZATION COMPLETE
    ===================================================== */

    console.log(
        "💗 Birthday website loaded successfully."
    );

    console.log(
        `🎁 ${getUnlockedGiftCount()} / 17 gifts currently unlocked.`
    );

});