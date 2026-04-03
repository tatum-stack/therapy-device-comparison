const products = [
    {
        id: "panasonic_highfreq",
        name: "パナソニック EW-RA550 (コリコランワイド)",
        manufacturer: "Panasonic",
        type: "高周波治療器",
        image: "panasonic_coricoran_highfreq_1774771827676.png",
        price: "約40,000円",
        frequency: "約9MHz (9,000,000Hz)",
        modes: "高周波連続パルス",
        weight: "約39g (本体) + 82g (肩アタッチメント)",
        battery: "充電式 (約12時間連続使用)",
        tradeoffs: {
            pros: ["ピリピリとした電気の刺激が全くなく快適", "仕事中・家事中に『ながら』治療が長時間可能", "アウターに響きにくい超薄型"],
            cons: ["物理的なマッサージ感（揉まれている感覚）はない", "局所的な激しい痛みへの即効性は弱い", "非常に高価"]
        },
        uniqueTech: "【高周波技術】業界唯一の家庭用高周波治療器。体内に深く浸透する高周波で血管を拡張し、こりを根本から改善します。",
        matchProfile: "work"
    },
    {
        id: "omron_basic",
        name: "オムロン HV-F021",
        manufacturer: "OMRON",
        type: "低周波治療器",
        image: "omron_hvf021_basic_1774771688778.png",
        price: "約5,000円",
        frequency: "1〜238Hz",
        modes: "15段階強さ / 6部位 / 3種もみ方",
        weight: "約100g",
        battery: "単4電池×2",
        tradeoffs: {
            pros: ["価格が手頃で初めての1台に最適", "直感的でシンプルな操作性", "低周波特有のしっかりしたマッサージ感"],
            cons: ["有線のコードがあるため使用中は動けない", "パットの劣化が早く定期交換（消耗品）が必要", "長時間の連続使用は逆に疲労を招く"]
        },
        uniqueTech: "【部位別オートモード】選べる3つのもみ方（たたく・もむ・おす）と部位専用プログラムをもつコンパクトなベストセラー機。",
        matchProfile: "budget"
    },
    {
        id: "omron_sports",
        name: "オムロン HV-F081",
        manufacturer: "OMRON",
        type: "低周波治療器・マイクロカレント",
        image: "omron_hvf081_sports_1774771738491.png",
        price: "約25,000円",
        frequency: "0.2〜200Hz / マイクロカレント",
        modes: "リカバリー / ペインケア / マイクロ",
        weight: "約290g",
        battery: "専用ACアダプタ",
        tradeoffs: {
            pros: ["アスリートも使う微弱電流（マイクロカレント）搭載", "関節や大きな筋肉を挟み込む専用パッド付属", "強いリカバリー効果と疼痛ケア"],
            cons: ["価格が高い", "コンセントが必要（携帯性が低い）", "準備や片付けがやや手間"]
        },
        uniqueTech: "【マイクロカレント】刺激を感じない微弱電流で、酷使した筋肉や関節の奥深くをじっくりケアし回復を促します。",
        matchProfile: "sports"
    },
    {
        id: "maxell_motecare",
        name: "マクセル もてケア",
        manufacturer: "maxell",
        type: "EMS / 低周波",
        image: "maxell_motecare_ems_1774771912677.png",
        price: "約10,000円〜",
        frequency: "17.5Hz (低周波)",
        modes: "多彩なトレーニング・リフレッシュステップ",
        weight: "約60g",
        battery: "充電式リチウムイオン電池",
        tradeoffs: {
            pros: ["ケーブルレスで邪魔にならない", "筋肉へダイレクトに収縮アプローチできる", "服の下でも隠しやすい薄型"],
            cons: ["パッド（ゲル）の消耗が比較的早い", "治療よりは筋肉の機能回復やトレーニング寄り"]
        },
        uniqueTech: "【完全コードレスEMS】多彩な周波数プログラムで筋肉をダイレクトに収縮させるEMS運動器。",
        matchProfile: "cordless"
    },
    {
        id: "atex_ems",
        name: "アテックス ルルドスタイル EMSシート",
        manufacturer: "ATEX",
        type: "EMSシート",
        image: "atex_lourdes_ems_1774771881415.png",
        price: "約5,500円",
        frequency: "約30Hz / 10000Hz",
        modes: "低周波 / 高周波EMSモード",
        weight: "約200g",
        battery: "USB充電 (オートオフタイマー内蔵)",
        tradeoffs: {
            pros: ["シートに乗るだけでふくらはぎや足裏の筋肉を刺激", "わずか1mm厚で丸めて持ち運び・収納が簡単", "おしゃれなデザイン"],
            cons: ["肩や腰などの局所ケアには不向き", "直接パッドを貼るタイプよりは刺激部位が限定される"]
        },
        uniqueTech: "【極薄EMSシート】わずか1mmのエクストラ・スリムシート。足裏や腕などを乗せるだけでアプローチ。",
        matchProfile: "fitness"
    }
];

document.addEventListener('DOMContentLoaded', () => {
    // Render Table
    const tbody = document.getElementById('compare-body');
    products.forEach(p => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td class="product-cell">
                <img src="${p.image}" class="thumb" alt="${p.name}">
                ${p.name}
            </td>
            <td>${p.manufacturer}</td>
            <td><span class="p-type">${p.type}</span></td>
            <td>${p.price}</td>
            <td>${p.frequency}<br><small>${p.modes}</small></td>
            <td>${p.weight}<br><small>${p.battery}</small></td>
        `;
        tbody.appendChild(tr);
    });

    // Render Cards
    const cardsContainer = document.getElementById('cards-container');
    products.forEach(p => {
        const prosHtml = p.tradeoffs.pros.map(pr => `<div class="t-pro"><span class="t-icon pro">✓</span><span>${pr}</span></div>`).join('');
        const consHtml = p.tradeoffs.cons.map(cn => `<div class="t-con"><span class="t-icon con">✗</span><span>${cn}</span></div>`).join('');

        const card = document.createElement('div');
        card.className = 'p-card';
        card.innerHTML = `
            <img class="p-image" src="${p.image}" alt="${p.name}">
            <div class="p-content">
                <div class="p-type">${p.type}</div>
                <h3 class="p-title">${p.name}</h3>
                <p class="p-tech"><strong>💡 独自技術：</strong><br>${p.uniqueTech}</p>
                <div class="tradeoffs">
                    <h4>トレードオフ（長所・短所）</h4>
                    ${prosHtml}
                    ${consHtml}
                </div>
            </div>
        `;
        cardsContainer.appendChild(card);
    });

    // Matcher Logic
    const quizBtns = document.querySelectorAll('.quiz-btn');
    const quizContainer = document.getElementById('quiz-container');
    const resultContainer = document.getElementById('result-container');
    const recommendedProductDiv = document.getElementById('recommended-product');
    const resetBtn = document.getElementById('reset-quiz');

    quizBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const profile = e.target.getAttribute('data-profile');
            const matched = products.find(p => p.matchProfile === profile);
            
            if (matched) {
                quizContainer.classList.add('hidden');
                recommendedProductDiv.innerHTML = `
                    <div class="match-card">
                        <img src="${matched.image}" alt="${matched.name}">
                        <div class="match-card-content">
                            <h4 style="color:var(--primary); margin:0 0 0.5rem 0;">${matched.type}</h4>
                            <h2 style="margin:0 0 1rem 0;">${matched.name}</h2>
                            <p>${matched.uniqueTech}</p>
                            <p><strong>選ばれた理由：</strong> ${e.target.innerText} という目的には、この機種の強みがもっともマッチします！</p>
                        </div>
                    </div>
                `;
                resultContainer.classList.remove('hidden');
            }
        });
    });

    resetBtn.addEventListener('click', () => {
        resultContainer.classList.add('hidden');
        quizContainer.classList.remove('hidden');
    });
});
