// ★ EDIT THIS FILE ONLY ★

const content = {
  // --- Background music ---
  // Put your .mp3 file in public/music/ and set the filename here
  // Set to null to hide the music button
  music: '/music/music.mp3',

  memories: {
    title: 'our memories',
    nextButton: 'SEE A LETTER',
    images: [
      { src: '/images/memory1.jpg', label: '❤️', tag: 'my fav' },
      { src: '/images/memory2.jpg', label: '❤️', tag: 'cute' },
      { src: '/images/memory3.jpg', label: '❤️', tag: 'forever' },
      { src: '/images/memory4.jpg', label: '❤️', tag: 'love' },
    ],
  },



  flowers: {
    title: 'for you',
    flowerName: 'TULIP',
    flowerSubtitle: 'just like you — rare & beautiful',
    poems: [
      `"كل سنه واحنا مع بعض ونفضل مع بعض العمر كله"`,
      `"بحبك يبنوتي🐻‍❄️❤️❤️"`,
      `"بدوخ من عيونكككك يكتكوتى🌟🩵"`,
      `"عايز افضل معاكى عمرى الجاي كله يا أغلى من عمرى🐻‍❄️🤎"`,
      `"انتى بيتي واهلى وسندي وكل حاجه فحياتى🏡🩵"`,
      `"انتى عمرى وبعد عمرى يا أغلى من عمرى💍❤️."`,
      `"ربنا يخليكي ليا ويجعلك من نصيبي🌟❤️."`,
      `"بحبك ينور عيني"`,
    ],
  },

  song: {
    title: 'our song',
    nextButton: 'A VIRTUAL FLOWERS FOR YOU',
    // Put your .mp3 in public/music/ and update this path:
    audioSrc: '/music/music.mp3',
    remindsText: 'this song always makes me think of you',
    songTitle: 'our song',
    artist: 'for you 🎵',
    highlight: 'every lyric feels like us 💕',
  },

  letter: {
    title: 'a letter',
    nextButton: 'A SONG FOR YOU',
    message: ` 
    بحبك يا أغلى واحلى حد فحياتى مليش غيرك وانتى سيب ان حاجات كتير تتغير فحياتى انتى مش حببتي بس انتى صحبتي واختى ومراتى وامى ربنا يخليكي ليا وميحرمنى منك أبدا عارف انى مقصر معاكى اوي بس بجد مليش غيرك يا احلى حد فحياتى وعمرى ما اعرف ابعد عنك او اسيبك ينور عيني انتى بنتي يسما وأقرب حد ليا في الدنيا دي كلها انتى احن حد عليا في الدنيا دي وأغلى حد بنسبالي في الدنيا دي ربنا يكتبك من نصيبي يسما
`,
    signoff: 'I love you always,',
    signature: 'Your love ♡',
  },


}

export default content
