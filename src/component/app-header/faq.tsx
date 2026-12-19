import { Modal, notification, Tabs } from 'antd';
import { FaqButtonLabel, QuoteContainer } from './styled';
import { useLanguage, useNotification } from 'src/service';
import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { FAQ_BUTTON_ID } from './model';

type Feedback = {
    author?: string,
    question: string,
    answer?: string | React.ReactNode,
    image?: string[],
};

const StyledQuoteContainer = styled(QuoteContainer)`
    text-align: center;
    blockquote,
    .answer {
        text-align: left;
    }
    img {
        max-height: 400px;
    }
`;
type Quote = {
    image?: string[],
    author?: string,
    question: string,
    children: React.ReactNode,
}
const Quote = ({
    image,
    author,
    question,
    children,
}: Quote) => {
    return <StyledQuoteContainer>
        <blockquote>
            {author && <label>{author}</label>}
            <div className="question">{question}</div>
        </blockquote>
        <div className="answer">{children}</div>
        {image && image.map((src, index) => <img key={`${src}-${index}`} className="image" src={src} alt={`answer preview ${index}`} />)}
    </StyledQuoteContainer>;
};

const currentReminder = '19/12/2026';
const feedbackList: Feedback[] = [
    {
        author: 'Long at Dec 16, 2026',
        question: 'In the future, could you provide HD card backs for us to use? Thanks.',
        answer: 'I certainly can search for high-quality card backs, but the app only renders cards from the front, so I\'m not sure if you can use it anywhere on the app lol.'
    },
    {
        author: 'Anonymous at Dec 14, 2026',
        question: 'Can you add a feature to that allows using Pendulum card frame but with 1 text box only?',
        answer: 'Right now I can\'t, unfortunately. I\'ve tried to edit the frame to split them up, but the result looks too choppy to use.'
    },
    {
        author: 'Anonymous at Dec 19, 2026',
        question: 'Grant us the ability to import our own custom fonts to use them in our cards',
        answer: 'Hi. While it is technically possible, each font used for the card name (I am assuming you want to customize card names, because the card itself uses 3-4 different fonts) has a lot of mini adjustments and measurements going on for them, so I can\'t make sure the card name will look right with your provided custom fonts.'
    },
    {
        author: 'RedSupernovaDragon at Dec 03, 2026',
        question: 'Any progress on the card compression issue so far? It still does look a bit off to me when typing specific long card names.',
        answer: 'Not yet, sorry. I\'m pretty busy at the time and can only afford to revisit the app once a week, so no real progress for this yet.'
    },
    {
        author: 'xMiraiMeteor at Dec 02, 2026',
        question: 'For the Scheme, is it possible to add an option for Passwords as well? Could save my time (I\'m just lazy renaming them).',
        answer: 'It\'s done, now you can export the card list by passwords.'
    },
    {
        author: 'RedSupernovaDragon at Nov 23, 2026',
        question: 'A button in the Manager to quickly delete cards would be helpful, since I plan to create and download them en masse, for example, Dark Magician and Blue-Eyes 30+ variations.',
        answer: 'Hi, now you can select multiple (or all) cards in the manager to delete them in batch.'
    },
    {
        author: 'Vendoz at Nov 21, 2026',
        question: 'Hello Lau, just found a solution for my own problem, by clearing the cache and pressing the paintbrush ^_^',
        answer: 'That\'s great to hear! Glad you have found a solution because I really am out of options to fix this otherwise.'
    },
    {
        author: 'RedSupernovaDragon at Nov 16, 2026',
        question: 'yes, now the level is aligned as it should! What about the slash in the ATK/DEF bar? Checking on real cards, it turns out that only a minor height increase is necessary.',
        answer: 'Hi, I\'ve pushed their height a bit, too; I try to go for a whole pixel because otherwise it creates a faint half-pixel which doesn\'t look good to me. Let me know if it looks ok to you now.'
    },
    {
        author: 'RedSupernovaDragon at Nov 09, 2026',
        question: 'Hello,\npossible minor update that could be implemented: are we sure that the level bar is aligned correctly? I mean horizontally, as by applying Level 12 it seems like it is not aligned to the artwork frame border (the rightmost star seems to go out a tiny bit, which also explains why the leftmost one appears shifted inside)',
        answer: 'I\'ve nudged the render position a bit to the right; it should have better alignment now. This affects every level number from 1 to 12.'
    },
    {
        author: 'Vendoz at Nov 02, 2026',
        question: 'RE:RE "Jittery letters on effect text"',
        answer: 'I\'ve tried to reproduce the issue on Firefox, but the result is still unlike your provided image. I\'m sorry, but right now I have no other lead to resolve the problem yet.',
        image: ['https://i.postimg.cc/8CYF7WxX/image.png'],
    },
    {
        author: 'Vendoz at Nov 01, 2026',
        question: 'RE: Just a heads up, I just found out the effect text become "jittery" every time I try to open the \'Text style\' tab.'
    },
    {
        author: 'Vendoz at Nov 01, 2026',
        question: 'IHello Lau, The effect text kinda like crunchy everytime i try to import an existing file, usually it solved itself by realoding the page.. however it kinda persistent now. Thanks for your time Lau.',
        answer: 'Hi, can you help me click the original size button (the button on the top right corner of the card when you hover the mouse over the top of it) and confirm that the problem still happens? I\'ve tried to recreate your problem, but so far everything seems fine on my device, so I\'m not sure what could cause the problem to persist yet.'
    },
    {
        author: 'Ryan at Oct 28, 2026',
        question: 'Importing a card loads the image as always cropped, needing to press "Use Whole Image".',
        answer: 'Hi, when you said "importing a card," did you mean import a real card (like writing "Blue-Eyes White Dragon" in the input panel), or did you mean you load a JSON file? This will help me narrow down the problem.'
    },
    {
        author: 'Anonymous at Oct 24, 2026',
        question: 'Just a question. Any way to:\n- Remove the Pendulum Effect box in pendulum mode?\n- Extend the height of the main effect box in pendulum mode?',
        answer: 'Hi there, unfortunately both are not possible at this moment. I have tried to implement this feature before, but the results are not good enough to ship. I may look at these again in the near future.'
    },
    {
        author: 'Xeno at Oct 23, 2026',
        question: 'Hello, I\'m having a rather strange issue, if I click on the "Download" button to save a card to my PC, it will override the saved folder used for the "Browse" button to whatever folder I saved the card to (I save artworks and completed cards in separate folders). But this doesn\'t happen in reverse, "Browse" does not reset the "Download" button. This was not always the case, neither of these buttons interfered with each other, but I haven\'t used this site in a few weeks so I have no idea when specifically this changed.\n\nThanks for making the best card maker on the internet, I\'ll make do with a shortcut for now.',
        answer: 'Thanks for your kind words. For the problem you mentioned, it is very likely a browser change that is outside of my control. I will try to look around for a fix, but chances are I can\'t really do anything about that.'
    },
    {
        author: 'Anonymous at Oct 22, 2026',
        question: 'Hi. The star seems a bit more round and smaller than the TCG one. I tried using it with Evil Twin and stuff, but it still looks the same :(',
        answer: 'Hi there, I have updated both forms of star icons, hopefully it looks better now.'
    },
    {
        author: 'RedSupernovaDragon at Oct 21, 2026',
        question: 'I\'m back! Yes, it\'s really hard to see if there is a problem or not on those letters, in your attached image. I personally see it on the cards produced, as well as on the site, but again if you need to do tests that\'s fine!\nAny progress on the other minor adjustment I mentioned, the ATK/DEF bar?',
        answer: 'To be honest, I completely forgot about that 🥲, I will look into it later. For the main problem regarding the card name, I *may* have some clues about what is going on, but I need to be able to reproduce it consistently before attempting any additional fix.'
    },
    {
        author: 'Anonymous at Oct 18, 2026',
        question: 'I tried applying my custom colour but the star icon is getting cropped up. It works fine by using the default colours.',
        answer: 'Hi there, could you try some other names like "Evil★Twins Ki-sikil & Lil-la" and see if the problem still persists? The app still renders correctly on my end, so I can\'t quite reproduce the issue just yet.',
        image: ['https://i.postimg.cc/L8DBMbsx/image.png'],
    },
    {
        author: 'Daniel at Oct 18, 2026',
        question: 'i add a custom frame in blending and it changes the cards backgorund color. when i add it over the sample blue eyes chaos max it turns darker blue but over a effect or spell the whole card becomes grey',
        answer: 'Hi there. If it is not too much of a hassle, could you send me the background file you are using? I have tried various options but can\'t quite reproduce your issue.',
    },
    {
        author: 'lukas Fawful at Oct 17, 2026',
        question: 'I know you don\'t want to do a Rush Duel template, but could you add more Card Layout options, like the name position/size, type and attribute size, please? I never got this close to make a good Rush Overframe card. Regardless of whether or not you end up implementing this, thank you for creating this site. It has already been a great help with my collections.',
        answer: 'Hi, adding more position options should be easy, but I will need a bit of time in the case of adjusting size, because the text might end up blurry or misaligned. Hopefully I can make share progress soon.',
    },
    {
        author: 'Anonymous at Oct 04, 2026',
        question: 'Hi. There seems to be an error when using the italics function. I tried using it, but only the first row gets italics - the other one stays normal. So I tried separating the two lines and make them italics individually or just add <i> without </i> but if I try and justify the text, the script doesn\'t work. Is there\'s something I\'m doing wrong?',
        answer: 'Thanks for your report, it is indeed a bug in the formatter. The italic tag should work across multiple lines without using additional formatting syntax. I have issued a fix for this.',
    },
    {
        author: 'RedSupernovaDragon at Sep 26, 2026',
        question: 'Ok, I\'ve seen the reply. The thing is that those defects can also be seen without zooming, if you look carefully. Are you sure that there is no way you can fix the problem on these longer names, like you did on "shorter" ones?',
        answer: 'I mean monitoring is the safest I can do right now, as I need to do my own test too to make sure I don\'t accidentally break other things. Even with the example of the Italian Number C62, I can only somewhat see the problem with the letter "i", but I can\'t really see the problem with the letter "o" and so if I try to fix them now, they will look off to me 🥲. You can see the attached image, using non-aliasing zoom, it\'s really hard to say both letters has some problem.',
        image: ['https://i.postimg.cc/tC2WqsqG/image.png'],
    },
    {
        author: 'Anonymous at Sep 22, 2026',
        question: 'When changing the opacity slider of the effect box in the layout row, the artwork gets stretched and there is no way to avoid this. Instead, I had a custom image as foil in the blending section which I wanted to show up in the text box semi transparently. The goal was actually to recreate a QCR effect with a custom logo instead of the 25th anniversary. I think this would be a great feature to add. Cheers and thanks for the great work.',
        answer: 'Hi there, the little box here will force the app to use the entire card image, leading it to stretch the artwork because it tries to fit a square image into a rectangle shape. You can untick it to preserve the ratio of the image.',
        image: ['https://i.postimg.cc/2SWv26tt/Screenshot-2026-09-24-at-18-56-42.png'],
    },
    {
        author: 'StardustixArt at Sep 21, 2026',
        question: 'Hi, I’ve published some resources for the Grand Master rarity on my profile (StardustixArt on DeviantArt). I’m not sure if they could be useful for the website, as they would need to be adapted a little. I can upload the Grand Master rarity border without any issues, but I’m having some problems with the attributes and the levels/ranks, despite the good quality. I also recreated the text box (both the proxy and realistic versions), but as I said, some adjustments still need to be made.',
        answer: 'Thank you so much for letting me know. I am currently a bit busy at the moment, but I will definitely get back to this when I have chance.',
    },
    {
        author: 'RedSupernovaDragon at Sep 20, 2026',
        question: 'I checked again the longest card names in my planned production and, with the zoom in function, I found some cases where some Is and Os appear to be off by a REALLY tiny bit. The maximum zoom possible (4x) reveals that those Is and Os are higher than their nearest letters.',
        answer: 'For this, I will not take any action for now and will only keep monitoring. Because at some point zooming may introduce anti-aliasing and supersampling that produce a rather unpredictable result between devices and browsers, which is honestly a pain to work on.',
    },
    {
        author: 'RedSupernovaDragon at Sep 20, 2026',
        question: 'Sending this to you so you can compare with real Purple Armageddon, in case you decide to change the namebox length. The left side is fine, it\'s the right side that imo stretches too close to the Attribute. However, this is a difference that becomes evident only if you have a real card to compare with.',
    },
    {
        author: 'RedSupernovaDragon at Sep 20, 2026',
        question: 'Well, yeah, maybe there are micro-adjustments, but as I said those were not problems in themselves, just a slight difference I noted with Italian cards. Those cards produced with the app are still very good. Additionally, on real cards, the rarity itself also affects the spacing: I have many italian Number cards in different rarities whose names are not aligned correctly! Therefore I only checked Common cards. I saw that you can simulate by adding spaces at the end of the card name, but personally I don\'t think I\'ll do this. The spacing between the namebox and the Attribute is okay-ish, I would not change it if there is no info available. After all, I\'m sure we can always find a minor difference between these cards and Konami\'s offical ones, but that\'s completely ok.\nI also know and use that button, it\'s the one that lets me zoom in to see if the letters are aligned or not.\n\nAnyway, since it appears that namebox still has some issue, I\'ll do extensive testing once again, but this time only on longer names like 62 and C62, since it basically didn\'t fail on short ones. I think there are some letters that do not fit correctly: I and O are surely off, the others seem fine.',
        answer: 'Thanks, I will keep that in mind. The only reliable digital source that I can use for alignment is AE cards, which is honestly not the best source to have, but at least it is close enough for common cases.'
    },
    {
        author: 'RedSupernovaDragon at Sep 19, 2026',
        question: 'It might be useful to check the letters again, since there might be some issues on longer text compression. In the Italian name of Number C62, I think that some letters like O and I do not behave well. but when it comes to these extremely long names, it\'s difficult to see, so it could very well be an illusion.\nThere are also two things I noticed that are not problem in themselves, but rather small differences with the real cards. When I was test-typing the names of Armageddon\'s forms (kinda long names), I noticed that Purple Armageddon\'s IT name is rendered differently from the other two Super Kings. The way it appears compressed on real cards is not different from the other two; on the app, instead, it\'s clearly less compressed due to it being shorter.\nThe second thing I noticed is that sometimes, one or more letters appear more prominently than others, but that\'s just due to their larger traits, like B and O. So I don\'t think this is an issue, but the first point still stands. I also got the general impression that the name box is very close to the Attribute, while on real cards the space is slightly bigger.',
        answer: 'It\'s hard for me to find Italian cards, but it seems like there are some deliberate micro adjustments going on (even though the image is not perfectly aligned, you can still see the difference). I\'m not sure if this is the case, but you can sort of simulate this by just adding empty spaces behind card names. I can adjust the spacing between the card name and its attribute, but I\'m lacking the information to make a general decision.\nAlso, for what it\'s worth, when evaluating the card, especially tiny things like alignment, you should use the "original size" function (Ctrl + Y, or the zoom icon at the top right of the card). It will display the card as the actual size (when you download it), not as the preview size, which will complicate things like this.',
        image: ['https://i.postimg.cc/DfBnMynM/image.png', 'https://i.postimg.cc/7LxKdDxs/image.png'],
    },
    {
        author: 'RedSupernovaDragon at Sep 18, 2026',
        question: 'Well, I\'m glad my extensive tests are useful. I finished typing in all the names of the cards I want to create with your app (from Dark Magician to Borreload, there are more than 200): never ran into a problem on the letters, so that is excellent!\nI also confirm that the issue on 3 and 5 is fixed: upon further inspection, I saw their tails do indeed extend a tiny bit lower, and now the app displays those names correctly; this naturally extends to numbers with letters like the C39s.\nIn conclusion, as far as my production is concerned, this issue seems to have been fixed, finally!',
    },
    {
        author: 'RedSupernovaDragon at Sep 18, 2026',
        question: 'Now that the namebox problem seems to have been fixed for good, maybe you can also adjust the ATK/DEF box.\nThe ? ATK seems fine, but I noticed that the slash has the same height as letters and numbers, while on real cards it is a bit higher. It is surely a minor point compared to the name issue, but if we can fix it, the card\'s realism would increase a bit. I checked on Japanese cards, btw, specifically the new versions of 104 that came out nearly two months ago.',
        answer: 'I see, let\'s me check them first.',
    },
    {
        author: 'RedSupernovaDragon at Sep 18, 2026',
        question: 'The same problem with the number 3 is also present on the number 5, like I found in the Italian name of "Number 95: Galaxy-Eyes Dark Matter Dragon". As far as I can see, in the pictures of real Italian "Number" cards I\'ve stored on my computer, the 5 and 3 seems to be perfectly aligned with the other numbers, which is something that your rendering still needs to achieve.',
    },
    {
        author: 'RedSupernovaDragon at Sep 18, 2026',
        question: 'The same problem with the number 3 is also present on the number 5, like I found in the Italian name of "Number 95: Galaxy-Eyes Dark Matter Dragon". As far as I can see, in the pictures of real Italian "Number" cards I\'ve stored on my computer, the 5 and 3 seems to be perfectly aligned with the other numbers, which is something that your rendering still needs to achieve.',
    },
    {
        author: 'RedSupernovaDragon at Sep 18, 2026',
        question: 'Yes, I can confirm that 3 extends too much below the line. Perhaps Konami uses a slightly modified version of Matrix Regular SC? Assuming this, there might be other differences, but fortunately only this is evident.',
    },
    {
        author: 'RedSupernovaDragon at Sep 18, 2026',
        question: 'Image to let you compare the Italian card with how the 3 in 39 is rendered. I wish I could send you the picture of card I\'ve downloaded; it might be useful to add this function in the reports! You can compare with this:',
    },
    {
        author: 'RedSupernovaDragon at Sep 18, 2026',
        question: 'I\'ve checked up to Utopia in the series of cards I want to create, typing ALL names to see if there are problems. I\'m happy to say that all letters behave well; however, we need to revisit the number situation. Last time you told me that 3 and 5 have the feature to extend below the line. Are you sure that this feature is implemented on real cards? Because looking at the recent Utopia retrain (for me, "Numero 39: Utopia, Emissario della Luce"), the 3 seems just off! Because it extends a lot under the line and it becomes particularly visible on this card.',
    },
    {
        author: 'RedSupernovaDragon at Sep 18, 2026',
        question: 'Hello Lauqerm!\nI saw the update on the site, and I have tested typing in the same names I used in the last month: with my great surprise (and joy) I can confirm all those letters now behave correctly. Those names I used in the test are the longest in Italian among the cards I\'m interested to create; however, since other cases may arise, I think further testing is needed before we can finally claim this "dreadful enemy" defeated for sure. As always, thank you for your hard work!',
        answer: 'I see, this is indeed a feature of the font as I said. But with the new approach, I have much more control over the letter size, so let me adjust the tail part of it a little bit. Based on cards like Number 51 and Number 35, the tail part of the numbers 3 and 5 does have a lower baseline compared to normal letters, just not that low like what we are currently have. I have reduced it a bit more to see if it fit better now. Your extensive test is very welcome.'
    },
    {
        author: 'RedSupernovaDragon at Sep 14, 2026',
        question: 'Hi! I have a question regarding the card name box/title background in YGO Carder.\n\nI\'m trying to recreate the soft/faded name box used on some Yu-Gi-Oh! cards/tokens, where the background behind the card name gradually fades into the card background on the right side instead of ending with a hard rectangular edge.\nIs there already a setting in YGO Carder that allows me to achieve this?\n\nIf not, would it be possible to add this as an option, for example as an alternative Name Box / Title Box style?\n\nIdeally, I would like to keep the normal card name and attribute placement, but have the name box fade smoothly into the surrounding card background.\n\nThanks a lot for your work on YGO Carder!',
        answer: 'Do you have any examples so I can take a look? It will be helpful for me to decide if the feature is feasible or not.'
    },
    {
        author: 'RedSupernovaDragon at Sep 10, 2026',
        question: '1 month has passed since your last reply on the problem, and I\'m happy to confirm that, indeed, "rogue" letters have been tamed *almost* successfully, at least on the examples I\'ve already sent in July. Now they\'re off by really, really a bit, you have to zoom in to clearly see that they don\'t fit in the correct range! Whatever this new approach is, it seems to be the right one. I have no problem waiting for further development, maybe this time we can truly fix this issue that was originally brought up more than 6 months ago.',
    },
    {
        author: 'RedSupernovaDragon at Sep 7, 2026',
        question: 'Writing this after almost a month to let you know that the problem, even though still present, has been reduced significantly (at least on the examples I tested on).',
        answer: 'Hi there, finally I can take a breather after a month of busy work irl! This version (v2.6.1) contains an entirely new approach for this problem (the third time I scrap everything and rewrite a new algorithm, (un)fortunately). Let\'s see how this one fares against this dreadful enemy.'
    },
    {
        author: 'Anonymous at Sep 6, 2026',
        question: 'Hi! First of all, I wanted to say congratulations on the card maker. it’s really perfect! There’s just one small correction you could make. Would it be possible to add an option so that the artwork of the overframes stops at the level of the box effect instead of extending beyond it? Thanks',
        answer: 'Thanks for your kind words. Hopefully I can adjust the feature soon™..',
    },
    {
        author: 'Anonymous at Aug 29, 2026',
        question: 'Hi! First of all, I wanted to say congratulations on the card maker. it’s really perfect! There’s just one small correction you could make. Would it be possible to add an option so that the artwork of the overframes stops at the level of the box effect instead of extending beyond it? Thanks',
        answer: 'Thanks for your kind words. Hopefully I can adjust the feature soon™..',
    },
    {
        author: 'Anonymous at Aug 29, 2026',
        question: 'Have you considered turning your app into an installable exe with Electron?\nBasically what it does is that it makes a small Chromium based browser that\'s programmed to only run the webpage or site you input when you type the command \nHere\'s the GitHub  https://github.com/electron/electron',
        answer: 'Hi there, I did consider shipping the app as an executable file using Electron, but it still needs some additional work that I\'m not really ready to do right now.',
    },
    {
        author: 'RedSupernovaDragon at Aug 06, 2026',
        question: 'I made a card called Squog the Car and the Q is a little below the U in terms of centering',
    },
    {
        author: 'RedSupernovaDragon at Aug 02, 2026',
        question: 'Last one for Dark Magician',
    },
    {
        author: 'RedSupernovaDragon at Aug 02, 2026',
        question: 'on G. It\'s tiny, but it\'s clearly there. Compared to the situation we had months ago, having fixed the problem for *almost* all cases I\'ve faced is remarkable as an improvement',
    },
    {
        author: 'RedSupernovaDragon at Aug 02, 2026',
        question: 'New report to help you with the text shrinking issue. I\'m sending the screenshots you requested; as far as I went in my card production, these are the only cases in which the problem is present.',
        answer: 'Thanks for both of your reports. You two share the same class of errors. Right now I\'m working on an entirely new approach for this inconsistency, and it may take some time, so please bear with it for a bit.',
    },
    {
        author: 'RedSupernovaDragon at Jul 29, 2026',
        question: 'Also reporting other cases of wrong text rendering in the name box, regarding letters with curved strokes. It seems like the old problem came back. And judging from the cards where it was found on, I deduce that the most baffling fact is that there is no single string of characters you can type to test if the problem has been fixed or not: Shining Neos Wingman clearly has the C in "Lucente" (I create cards in Italian) too high, but paradoxically the new Blue-Eyes with the longest name of all its forms (White Phantom Beast, for me "Drago Bianco Occhi Blu, la Bestia Fantasma Bianca") seems just fine! I think I\'ll stop my card production until we\'ll be sure that this damned issue is fixed.',
    },
    {
        author: 'RedSupernovaDragon at Jul 29, 2026',
        question: 'Hello,\nI\'ve finally started the production of custom cards for all the protagonists and rivals\' ace monsters (+evolutions), and it\'s going well.\nHowever, I noticed the same text compression issue on just one card, "Shining Neos Wingman", so a long card name that shrinks wrongly the letters S and C. I was wondering if you could fix that issue, hopefully without changing the rendering on other card names. I\'ve currently created more than 100 cards, spanning from Dark Magician to Armed Dragon LV10 (which I consider the GX rival ace). I still have plenty of work to do, and I\'d like to keep the 99% cards that have the names rendered correctly. Thank you for your hard working!',
        answer: 'It\'s unfortunate to hear that. Can you attach some images so I can visualize the problem better? Honestly, I\'m out of idea from the last time I attempt the fix, and my best bet right now is a fix that may noticeably reduce the sharpness of the letter which I would want to avoid if possible.'
    },
    {
        author: 'Anonymous at Jul 28, 2026',
        question: 'I\'m unable to save the image on Android. I\'ve tried both Brave and Firefox. When long pressing on the image, I don\'t get any options, and trying to use the download option presents a "right-click image to save image".',
        answer: 'Hi, thanks for your report, the "long" download button should be working correctly now.'
    },
    {
        author: 'Anonymous at Jul 24, 2026',
        question: 'If you can\'t find the entire set of symbols I can provide you with the symbols required',
        answer: 'Thank you. I did find out about a Deviant Art account that offers a full set of astral symbols, but still because those are not standard font, it will take a considerable effort from me to support them, hence I can\'t promise anything yet.'
    },
    {
        author: 'Blake at Jul 22, 2026',
        question: 'When I go to my files, I don’t see the card I downloaded.',
        answer: 'Have you checked the downloads button (the icon with a downward arrow) to see where the file is going? Once the download succeeds it is outside the app\'s control, so I can\'t help further with that.'
    },
    {
        author: 'Anonymous at Jul 21, 2026',
        question: 'Can you give us the feature to use the Astral glyphs from Yu-Gi-Oh ZEXAL?',
        answer: 'I think it is MAYBE possible, but it would be a hard feature for sure, and I have no plan for it in near future.'
    },
    {
        author: 'Anonymous at Jul 21, 2026',
        question: 'Would it be possible to add the templates from the 4Kids version of the Yu-Gi-Oh anime to this card maker please??'
    },
    {
        author: 'Anonymous at Jul 14, 2026',
        question: 'Would it be possible to add the templates from the 4Kids version of the Yu-Gi-Oh anime to this card maker?',
        answer: 'I think it is possible, but only when I have free time for that, so no promise right now.'
    },
    {
        author: 'Anonymous at Jul 7, 2026',
        question: 'RE: Oh okay, My bad.. I just realized that Art over link arrows only affected deactivate arrows, i didn\'t notice cuz i always hide them (－‸ლ). For my 2nd problem tho.. it only occured after the minor fix on the last patch. i tried using different browser and refresh the pages, the problem still persist. I guess it\'s only on my end then.. however, it\'s only a minor problem, it isn\'t a bother at all. Thanks for the recognition as always ^_^',
        answer: 'Well, there is some conflict about how the feature should behave among different people, so I will expand the options a little so you can have more control. Now you can choose between always putting arrows on top (default), always putting arrows on bottom, or putting only activated arrows on top.'
    },
    {
        author: 'Anonymous at Jul 7, 2026',
        question: 'https://www.mediafire.com/file/da55eqj9x1jjyi7/no-name.png/file\nhttps://www.mediafire.com/file/hoakmbyp0n9nz7f/kernel.png/file\n\nthe no-name file is a mechanic called Animus, the file named kernel is a mechanic called, well, Kernel',
        answer: 'I\'ve checked your files, and those icons inside the artwork are part of the mechanic and can be toggled on/off, right? That\'s much more complex than normal frames, and unfortunately I can\'t afford to implement them right now.'
    },
    {
        author: 'Anonymous at Jul 7, 2026',
        question: 'Artwork over Name/Arrows doesn\'t work',
        answer: 'Hi, I\'ve checked your card data. Please make sure the following options (see attached image) are enabled in the Blending button.',
        image: ['https://i.postimg.cc/63Ln6ch3/image.png'],
    },
    {
        author: 'Vendoz at Jul 6, 2026',
        question: 'Hello again!, I don\'t know if it just me.. but i encountered some problems. First, the Art over link arrows seems broken, it just doesn\'t work at all. Second, It\'s lagging every time i try to input ATK/DEF. Thanks! ^_^',
        answer: 'Hi, I tested the card with the same settings and haven\'t encountered any issues (you can see the result below). Are you using a large image (over ~5 MB) or has the app been running for a very long time? Have you tried refreshing the page yet? That info will help me diagnose the problem further.',
        image: ['https://i.postimg.cc/L4YFd03J/download.png'],
    },
    {
        author: 'Vendoz at Jul 6, 2026',
        question: 'Hello again!, I don\'t know if it just me.. but i encountered some problems. First, the Art over link arrows seems broken, it just doesn\'t work at all. Second, It\'s lagging every time i try to input ATK/DEF. Thanks! ^_^',
        answer: 'Hi, I tested the card with the same settings and haven\'t encountered any issues (you can see the result below). Are you using a large image (over ~5 MB) or has the app been running for a very long time? Have you tried refreshing the page yet? That info will help me diagnose the problem further.',
        image: ['https://i.postimg.cc/L4YFd03J/download.png'],
    },
    {
        author: 'Vendoz at Jul 6, 2026',
        question: 'Hello again!, I don\'t know if it just me.. but i encountered some problems. First, the Art over link arrows seems broken, it just doesn\'t work at all. Second, It\'s lagging every time i try to input ATK/DEF. Thanks! ^_^',
        answer: 'Hi, I tested the card with the same settings and haven\'t encountered any issues (you can see the result below). Are you using a large image (over ~5 MB) or has the app been running for a very long time? Have you tried refreshing the page yet? That info will help me diagnose the problem further.',
        image: ['https://i.postimg.cc/L4YFd03J/download.png'],
    },
    {
        author: 'Anonymous at Jul 3, 2026',
        question: 'Can you add these 2 mechanics into your card maker\nill send links to what each monster looks like \nhttps://www.mediafire.com/file/7suafoa2zsd220q/Nexus+Core+Kernel+Dragon.png/file\nhttps://www.mediafire.com/file/wtxj50r2vjjc1k8/Julius+Caesar+The+Eternal+Dictator.png/file\n\nplease add',
        answer: 'Hi, do you have a textless version of these? (no name, no effect, no stats, etc.) If you do, please send them to me and I will add them to the app.',
    },
    {
        author: 'Anonymous at Jul 1, 2026',
        question: 'The text seems to be cropped at the bottom',
        answer: 'Hi there, I\'m well aware of the problem, unfortunately this is a bug with Chrome on Windows that I\'m unable to fix :\'(.'
    },
    {
        author: 'Vendoz at Jun 25, 2026',
        question: 'Hi! It\'s me again :) Is it possible to make "Background" and "Replace Frame" be 2 different tools? because i want to replace the frame but keep the original background intact within card frame. the way i usually do is to edit them separately in Photoshop, however it would be nice if the card maker itself has these features as their own tool. Thanks!! ^_^',
        answer: 'Yeah, it\'s a nice idea actually. I will implement this when I have time.'
    },
    {
        author: 'xMiraiMeteor at Jun 21, 2026',
        question: 'Hi!\nAs I was making Link Overframes, I noticed that the art is not covering the Link Arrows. Is it possible for it to be added as a separate option like how you can optionally overlap the art above the name and Level/Rank? Do let me know if this was already reported as I only skimmed through the feedbacks. (typical Yu-Gi-Oh player behavior)',
        answer: 'Hi, the option now also supports link markers. So checking the box will make the artwork goes above the card name, stars and link arrows.'
    },
    {
        author: 'Snow at Jun 19, 2026',
        question: 'Hi! Sorry to disturb you guys, this card maker is amazing!!!!! Its the best I\'ve used. I would like to know if it\'s possible to remove the effect textbox and write on the place it originally it was, like the image on the card. Also, does the card maker have a full reset button? Like one that undo everything I\'ve selected previously and make the settings go back to how it was when I\'ve oppened de card maker (even advanced options, like "boundless" or "keep art border"). Sorry for the questions, thx for the card maker!!!!!!',
        answer: 'Hi there, when you move your mouse over the card, you will see two additional options appearing on the top right of them, including the full reset option, or you can also press the app\'s logo on the header. For your request about removing effect textbox, let\'s me check my assets to see if it is possible first, then I will get back to it later.',
        image: ['https://i.postimg.cc/RFRQNt5m/image.png'],
    },
    {
        author: 'Anonymous at Jun 07, 2026',
        question: 'I think a little of both, make the manager function export in mse-set',
    },
    {
        author: 'Anonymous at Jun 05, 2026',
        question: 'Can you let us export to MSE as well?\nMSE would be Magic Set Editor',
        answer: 'I have updated the export feature for single cards and the convert feature for card lists (be careful that you still need to save your list as a CSV later). You may try it now. There are a bunch of templates and I\'m not really sure which to use, so I\'m trying to convert it to the standard Series 10 template first.',
        image: ['https://i.postimg.cc/V6h88gB0/image.png'],
    },
    {
        author: 'Lukas at Jun 19, 2026',
        question: 'Now when I load my cardlists all the monsters lose their attributes, that didn\'t happened before',
        answer: 'I have issued a fix. If you haven\'t overwritten the list yet, it should display attributes properly now.',
    },
    {
        author: 'Vendoz at Jun 18, 2026',
        question: 'Hello, First thing first.. Thank you for all the works you\'ve been doing and to keep improving the plugin. I have a suggestion, Is it possible to make the art to be on top of level icons and card name?. Or, make the card name and level icons kinda blending in into the art if the art is on top of them. Thank You ^_^',
        answer: 'Hi, you can use the feature in the Blending menu. The result will be like below.',
        image: [
            'https://i.postimg.cc/4NwYM2Lz/Screenshot-2026-06-18-at-19-59-18.png',
            'https://i.postimg.cc/nzQ7fKj8/image.png',
            'https://i.postimg.cc/Xvb6ksV9/image.png',
        ],
    },
    {
        author: 'Lucky Zaneabane at Jun 15, 2026',
        question: 'I honestly may just be messing something up somehow, But is there a way to upload custom attributes? Ive uploaded an attribute image and it pops up in the level area but i dont see a way to possibly move it to the attribute area',
        answer: 'Hi, you may have mistakenly used the custom level/rank feature. You can find the custom attribute feature here.',
        image: ['https://i.postimg.cc/tCdSzpB8/Screenshot-2026-06-16-at-15-37-23.png']
    },
    {
        author: 'Anonymous at Jun 14, 2026',
        question: '"If you want to modify card layers, or use it in any public project, please contact Grezar or 9558able directly." there\'s an issue there in that they seem to be pretty stuck up and condesending people who don\'t reply to others. This project has potential to be alot better and overtake all other competition in its field, but idk how you expect to gain from outside opinion and improve it when there\'s no way to contact you and the people you have put up to be contacted are stuck up and condesending.',
        answer: <div>
            Hi there. As mentioned, you only need to contact grezar/9558able if you <span style={{ color: 'lightgreen' }}>want to do something with the card template itself</span>, since they own the templates and only lend them to me for this app.
            <br />
            You can still send questions, feedback, or feature requests to me directly. In fact, you're doing it right now through the Report function as you can see 😅.
            <br />
            As for the artists, they are friendly and generous enough to allow me to use their work for free, so I'm not sure what your experience with them was. Neither of them visits their DeviantArt page regularly, so it's normal if they don't reply promptly.
        </div>,
    },
    {
        author: 'RedSupernovaDragon at Jun 08, 2026',
        question: 'I tried the full caching option and it worked just fine. I specify my question from yesterday: I was wondering if you plan to eventually release this app as an .exe file that can be downloaded and installed through a wizard, in order to be executed completely outside of Chrome. Something like MSE, but better and ygo-only: Magic Set Editor is provided on their official site as a zip folder containing the app and all the assets (card frames, etc.) you need. This would truly be helpful, but if you don\'t have such plans, I\'ll keep using the site or the cached version.',
    },
    {
        author: 'RedSupernovaDragon at Jun 07, 2026',
        question: 'Hello,\njust a simple question: are you planning to release an installable offline app? I mean something like MSE, an app that can be installed on a computer with all the assets you need to create cards. I was wondering about this because, while the site is fine for me, being able to create hundreds of cards without the necessity of a wi-fi connection would truly be awesome.',
        answer: 'Right now the install option is my solution for the app to work offline. Not only does it work on both mobile and desktop, it also doesn\'t require me to modify the codebase much (besides, from the outside it is no different than your everyday apps anyway, just click the icon and start working). Creating an executable version of the app requires a completely different skill set than I have, so I\'ll only do it if there\'s a really (and I mean really) convenient way to convert. Otherwise, managing two different codebases will quickly destroy the project.',
    },
    {
        author: 'Anonymous at Jun 05, 2026',
        question: 'I just like to tell you that there\'s a delay between inputting the text or changing the template and the result updating, please fix',
        answer: 'Hi, unfortunately this is a technical limitation of the current implementation, as the card rendering process is quite heavy and it can cause some delay. I have updated the app to show a loading indicator when the app is busy rendering, so you can at least know that the app is working on it. I will keep trying to optimize the performance to reduce the delay as much as possible.',
    },
    {
        author: 'No name hack at Jun 01, 2026',
        question: 'I want made card overframe without frame pendulum effect, only scale pendulum appear, must options',
        answer: 'Hi, based on what you are describing, I\'m assuming you want the result to look something like this? If you confirm it, I can start working.',
        image: ['https://i.postimg.cc/SRkXcBb6/Untitled.jpg'],
    },
    {
        author: 'RedSupernovaDragon at May 22, 2026',
        question: 'Correction from my previous report: it was a spoof, adding the letter I forgot (F) brought back the situation I explained yesterday, including the problem of number 2. However, this shows that 1 can appear higher or lower depending on text length.',
    },
    {
        author: 'RedSupernovaDragon at May 22, 2026',
        question: 'Currently, the right half of the Name field cannot have dye and a custom foil applied to it at the same time: The custom foil will only render without any dye applied, otherwise only the dye is shown. The left half of the Name field does not have that limitation.',
    },
    {
        author: 'RedSupernovaDragon at May 21, 2026',
        question: 'Thank you for fixing the infamous issue of text compression in the name box. As far as I can tell, using the site from my pc, everything now seems fine. The numbers, however, are still troubled by this issue, as you can see from my screenshot. It seems that problems are localized, at least: 1 and 2 refuse to follow the same upper common line as the other letters and numbers, while 3 and 5 go off the lower limit.',
        answer: 'That\'s true, number 3 and 5 reaching a bit lower than the baseline is a feature of the font, so I have no plan to update that.',
    },
    {
        author: 'Anonymous at May 22, 2026',
        question: 'Currently, the right half of the Name field cannot have dye and a custom foil applied to it at the same time: The custom foil will only render without any dye applied, otherwise only the dye is shown. The left half of the Name field does not have that limitation.',
        answer: 'Thanks for your report, I have updated the behavior.'
    },
    {
        author: 'RedSupernovaDragon at May 21, 2026',
        question: 'Another minor issue that I found involves the question mark in ATK/DEF points. It should have the same height as the digits, but it goes lower. Particularly evident when you test this typing absurd ATK values like "2?".\nThe problem does not affect other strange ATKs like X000, so letters are ok.',
        answer: 'Yeah, the question mark use a different scale so it doesn\'t align properly. I have adjust it a bit.'
    },
    {
        author: 'RedSupernovaDragon at May 21, 2026',
        question: 'Also reporting that for some reason I\'m seeing two bars on the right which I can slide. The problem is that If I slide the rightmost one, I end up in a white area, \'below the limit\', while the inner one does its job right, navigating to the bottom of the site and not further. I tried to send you a screenshot, but unfortunately the window cannot capture it. Adding to this strangeness is that right now, as I\'m writing this report, I see only the correct bar, but when I\'ll close the report the "fake" bar will return. Hoping that this will be enough to solve this problem.',
        answer: 'I think I have some idea about this so I can try, but this can be a result of a lot of factor so not sure if I can fix it consistently.'
    },
    {
        author: 'TOVYA at May 19, 2026',
        question: 'Hello bạn, khi chạy trên local với Docker thì mình gặp vấn đề:\n```\nerror: Auth token is required for this request. Please run `sentry-cli login` and try again!\n```\nĐồng thời mình thấy cách chạy Docker có phần hơi rối rắm.\nTin vui là bạn không cần phải fix lỗi cũng như refactor lại cho bạn, mình đã làm sẵn rồi. Nhớ check PR #21 nhé.',
        answer: 'Ok nha bạn, mình sẽ review PR của bạn sớm.',
    },
    {
        author: 'Knezzo at May 18, 2026',
        question: 'Hi , I am unsure if this has been asked already, but I want to qsk nonetheless. Are you planning on adding the "Grandmaster Rare" styled outline for the cards (with the hieroglyphs) as well as (an optional?) series tracker on the bottom left like the Grandmaster Rares have? I\'d really appreciate it! Thank you very much for making this Card maker',
        answer: 'Of course! I am waiting for high quality assets to implement these new rarities, including rainbow colored frame and hieroglyph pattern for Grandmaster Rare. I will add them as soon as I can get the assets ready, hopefully I won\'t need to wait too long.',
    },
    {
        author: 'RedSupernovaDragon at May 16, 2026',
        question: 'Test with capital letters: G, O, Q with height issue, along with the numbers. Also reporting that the N may occasionally appear lower than it should be in long names (C62), similarly to its lowercase counterpart.',
    },
    {
        author: 'RedSupernovaDragon at May 16, 2026',
        question: 'Hello again, Lauqerm\nI went off for almost two months, but now I\'m back. Glad to see that you are working hard trying to find a solution for the text compression issue in the name box. I\'ve seen that others have reported similar issues in these past months, so I\'m adding my screenshots as well. For starters, letter O can also go off in the other direction, below the line, as seen in this picture, Italian name for Purplish Armageddon. Even before finding this site back in February, I had the intention to create Italian proxies of the heroes and rivals ace cards (from DM to VRAINS), along with their forms, of course. I prefer the 813x1185 resolution, btw. Your site is just what I need, so I\'m hoping that you\'ll eventually fix the text at all scales.',
        answer: 'Thank you for helping me find these cases, I will try to adapt my fix accordingly.'
    },
    {
        author: 'Anonymous at April 30, 2026',
        question: 'Now the image just literally goes over the frame, like literally I can\'t see the effect box',
        answer: <div>Well from your attached screenshot I thought the transparent effect box was intentional 😅. But regardless, just pull up the effect opacity back to 100. <a href='https://lauqerm.github.io/ygocarder/?data=%7B%22fm%22%3A%22tcg%22%2C%22rg%22%3A%22en%22%2C%22fr%22%3A%22fusion%22%2C%22lt%22%3Afalse%2C%22lf%22%3A%22auto%22%2C%22rf%22%3A%22auto%22%2C%22rpf%22%3A%22auto%22%2C%22fo%22%3A%22normal%22%2C%22op%22%3A%7B%22opbd%22%3A100%2C%22oppd%22%3A100%2C%22optx%22%3A100%2C%22opnm%22%3A0%2C%22opbf%22%3A%22%23404040%22%2C%22opab%22%3Atrue%2C%22opnb%22%3Atrue%2C%22opeb%22%3Afalse%2C%22opfb%22%3Atrue%2C%22opbl%22%3Afalse%7D%2C%22fn%22%3A%5B%5D%2C%22afn%22%3A%22normal%22%2C%22of%22%3A%5B%22normal%22%2C%22normal%22%2C%22normal%22%2C%22normal%22%5D%2C%22na%22%3A%22Junko%22%2C%22nst%22%3A%22predefined%22%2C%22ns%22%3A%7B%22nsep%22%3A90%2C%22nset%22%3A0%2C%22nsey%22%3A90%2C%22nsfs%22%3A%22%23cfc6de%22%2C%22nsft%22%3A%22Auto%22%2C%22nsgd%22%3A0%2C%22nscg%22%3A%220.000%7C%23eef10b%2C0.5%7C%23d78025%2C1.000%7C%237e20cf%22%2C%22nshe%22%3Afalse%2C%22nshg%22%3Afalse%2C%22nshl%22%3Afalse%2C%22nshs%22%3Afalse%2C%22nshfs%22%3A%22%23010101%22%2C%22nslc%22%3A%22%23000000%22%2C%22nslox%22%3A0%2C%22nsloy%22%3A0%2C%22nslw%22%3A0%2C%22nspt%22%3A%22none%22%2C%22nspr%22%3A%22rare%22%2C%22nssb%22%3A0%2C%22nssc%22%3A%22%23000000%22%2C%22nssox%22%3A0%2C%22nssoy%22%3A0%7D%2C%22at%22%3A%22LIGHT%22%2C%22att%22%3A%22auto%22%2C%22sf%22%3A%22NO+ICON%22%2C%22it%22%3A%22auto%22%2C%22st%22%3A6%2C%22stl%22%3A%5B%5D%2C%22sa%22%3A%22auto%22%2C%22ar%22%3A%22https%3A%2F%2Fi.imgur.com%2Fh5kXZeC.png%22%2C%22ad%22%3A%22%22%2C%22as%22%3A%22online%22%2C%22af%22%3Afalse%2C%22ast%22%3A%7B%22asfx%22%3Afalse%2C%22asfy%22%3Afalse%7D%2C%22arc%22%3A%7B%22aru%22%3A%22%25%22%2C%22ara%22%3A1%2C%22arx%22%3A0%2C%22ary%22%3A4%2C%22arw%22%3A100%2C%22arh%22%3A89.5%7D%2C%22hbg%22%3Atrue%2C%22bg%22%3A%22https%3A%2F%2Fi.postimg.cc%2FncXnFCGh%2FConstellation-Monster.webp%22%2C%22bgd%22%3A%22%22%2C%22bf%22%3Atrue%2C%22bst%22%3A%7B%22bsfx%22%3Afalse%2C%22bsfy%22%3Afalse%7D%2C%22bgs%22%3A%22online%22%2C%22bgt%22%3A%22frame%22%2C%22bgc%22%3A%7B%22bgu%22%3A%22%25%22%2C%22bga%22%3A0.685%2C%22bgx%22%3A0.0910746812386094%2C%22bgy%22%3A0%2C%22bgw%22%3A99.81785063752277%2C%22bgh%22%3A100%7D%2C%22ovg%22%3A%22%22%2C%22ovgd%22%3A%22%22%2C%22ovf%22%3Atrue%2C%22ovt%22%3A%22border%2Csource-in%7Cframe%2Cnone%22%2C%22ovst%22%3A%7B%22ovsfx%22%3Afalse%2C%22ovsfy%22%3Afalse%7D%2C%22ovgs%22%3A%22online%22%2C%22ovgc%22%3A%7B%22ovgx%22%3A0%2C%22ovgy%22%3A0%2C%22ovgw%22%3A100%2C%22ovgh%22%3A100%2C%22ovgu%22%3A%22%25%22%2C%22ovga%22%3A0.685%7D%2C%22sivg%22%3A%22%22%2C%22sivgd%22%3A%22%22%2C%22sivf%22%3Atrue%2C%22sivst%22%3A%7B%22sivsfx%22%3Afalse%2C%22sivsfy%22%3Afalse%7D%2C%22sivgs%22%3A%22online%22%2C%22sivgc%22%3A%7B%22sivgx%22%3A0%2C%22sivgy%22%3A0%2C%22sivgw%22%3A100%2C%22sivgh%22%3A100%2C%22sivgu%22%3A%22%25%22%2C%22sivga%22%3A1%7D%2C%22lm%22%3A%5B%221%22%2C%223%22%2C%227%22%2C%229%22%5D%2C%22lr%22%3A%22%22%2C%22il%22%3Afalse%2C%22ip%22%3Afalse%2C%22pf%22%3A%22auto%22%2C%22pe%22%3A%22Once+per+turn%3A+You+can+pay+800+LP%2C+increase+this+card%27s+Pendulum+Scale+by+1.%22%2C%22rs%22%3A%224%22%2C%22bs%22%3A%224%22%2C%22psi%22%3A%22medium%22%2C%22ta%22%3A%5B%22Fairy%22%2C%22Fusion%22%2C%22Effect%22%5D%2C%22es%22%3A%7B%22cdtl%22%3A%22strict%22%2C%22efs%22%3A%22auto%22%2C%22eus%22%3A0%2C%22ebg%22%3A%22auto%22%2C%22eml%22%3A0%2C%22ejr%22%3A100%7D%2C%22ps%22%3A%7B%22pfs%22%3A%22auto%22%2C%22pus%22%3A0%2C%22pbg%22%3A%22auto%22%2C%22pml%22%3A0%2C%22pjr%22%3A100%7D%2C%22ef%22%3A%22%5B2%2B+Effect+Monsters+on+your+field%5D%5CnEach+time+an+opponent%27s+monster+activates+its+effect%2C+place+1+Pure+Counter+on+that+opponent%27s+monster+%28max.+1%29+after+that+effect+resolves.+Unaffected+by+activated+effects+from+monster+with+a+Pure+Counter.+Cannot+be+destroyed+by+battle+with+monsters+with+a+Pure+Counter.%22%2C%22si%22%3A%22YGOC-EN001%22%2C%22atk%22%3A%222000%22%2C%22def%22%3A%222000%22%2C%22pw%22%3A%2218199611%22%2C%22sti%22%3A%22holo5%22%2C%22fe%22%3A%221%3Cst%3E+Edition%22%2C%22ife%22%3Atrue%2C%22act%22%3A%22%22%2C%22hct%22%3Afalse%2C%22isp%22%3Afalse%2C%22ile%22%3Afalse%2C%22idt%22%3Afalse%2C%22ilc%22%3Afalse%2C%22cr%22%3A%22%C2%A92020+Studio+Dice%2FSHUEISHA%2C+TV+TOKYO%2C+KONAMI%22%2C%22fh%22%3Atrue%2C%22sts%22%3A%5Bfalse%2C%22%23010101%22%2Cfalse%2C%22%23000000%22%5D%2C%22tts%22%3A%5Bfalse%2C%22%23010101%22%2Cfalse%2C%22%23000000%22%5D%2C%22ets%22%3A%5Bfalse%2C%22%23010101%22%2Cfalse%2C%22%23000000%22%5D%2C%22pts%22%3A%5Bfalse%2C%22%23010101%22%2Cfalse%2C%22%23000000%22%5D%2C%22ots%22%3A%5Btrue%2C%22%23ffffff%22%2Ctrue%2C%22%23000000%22%5D%2C%22dl%22%3A%5B%22%22%2C%22%22%2C%22%22%2C%22%22%2C%22%22%2C%22%22%2C%22%22%5D%2C%22fl%22%3A%5B0%2C0%2C0%2C1%5D%2C%22ve%22%3A3%7D' target='_blank' rel='noreferrer'>This link</a> contains a sample card with your frame already applied, you can work from here if you still have trouble adjusting the config.</div>,
        image: ['https://i.postimg.cc/cJCJnXQR/image.png'],
    },
    {
        author: 'Anonymous at April 30, 2026',
        question: 'That didnt work, even though i did everything you told me, is there smth im missing?',
        answer: 'Your frame crop is a bit off so it does not align with other elements on the card. You can use the "Use whole image" option to ignore manual crop and use the full image instead. Let me know if there is still any issue after that.',
        image: ['https://i.postimg.cc/Dfqqd5VQ/image.png'],
    },
    {
        author: 'Anonymous at April 29, 2026',
        question: 'this is the frame i want \nhttps://static.wikia.nocookie.net/ycm/images/4/46/Constellation_Monster.png/revision/latest?cb=20180202161511\n\nif we can pull it off thats good, but if we cant then can i get a feature that lets me add custom templates like this one to your app?',
        answer: 'Hi, it takes a bit of set up but you can certainly apply your template in the app. Below is a step-by-step guide and the end result.',
        image: [
            'https://i.postimg.cc/HL4PXZjw/test.png',
            'https://i.postimg.cc/Z5gyj4v0/download-(2).png',
        ],
    },
    {
        author: 'Anonymous at April 28, 2026',
        question: 'I saw a card template once and thought "wow it would be rly cool if i made a card outta this", then i realised i couldn\'t, so could you give us the feature to upload our own custom templates without needing to use the default ones??\n\nOh, and by templates i mean the Monster templates',
        answer: 'Hi, what does your template look like? The app supports customizing a variety of card components, including background layer, foil, etc. If you can provide more details about your template and which part you want to customize, I may be able to suggest how to achieve that with current features or by adding new ones if needed.',
    },
    {
        author: 'Ryan at April 24, 2026',
        question: 'Importing a Spell Card (haven\'t tried on Traps) don\'t auto attach the Spell Attribute and show ATK/DEF like a Monster card.',
        answer: 'Thanks for your report, I have fixed the issue.',
    },
    {
        author: 'Anonymous at April 18, 2026',
        question: 'I want to remove the pendulum effect frame, as it\'s already available on the overframe card',
        answer: 'Do you want to be able to remove the effect background as well? I may give it a try.',
    },
    {
        author: 'Anonymous at April 14, 2026',
        question: 'Hey it\'s me again, i see that the issue wasnt fixed, ik if the issue lasts more than 2 weeks then you are unable to fix it, but pls reconsider.\nheres a screenshot for reference',
        answer: 'I have update the formatting in card name and effects to adapt with Arabic, you may try it now.'
    },
    {
        author: 'Anonymous at April 12, 2026',
        question: 'Hi Lauqerm, have you fix the issue of G and S leeters😭😭 i think the height issue cameback maybe came from the shrinkage of the attribute icons in the name box 🤔🤔',
    },
    {
        author: 'Anonymous at April 09, 2026',
        question: 'The S and G letter now are lower than other letters Lauqerm, i tried on Slifer the Sky Dragon, its same as the N letter issue before you fixed for me 😭😭😭',
        answer: 'Can you provide some images / screenshots to help me visualize the issue better? It\'s pretty weird because I never adjust the letter S so it very unlikely that it bugged out right now when it is not before.'
    },
    {
        author: 'Anonymous at April 09, 2026',
        question: 'Hello, its me again.\nThe same issue is back with G letter again Lauqerm, please fix it 😭😭😭',
        answer: 'Oh man 😭.'
    },
    {
        author: 'Anonymous at April 09, 2026',
        question: '"From my tests, the condense option is still saved correctly when you export the card, then re-import it later or refresh the page."\n\nI don\'t know what to say. It simply is not stored as a saved toggle feature whenever I import the card list. It\'s a very minor thing and a peeve at worst. I cannot say it\'s exclusively a me thing, but if you say it should work that way, then it just doesn\'t do it for me.',
        answer: 'I see. I have tried apply a fix for this, hopefully this will resolve the issue. But if it still persists, could you send me a part of your card list as well? (not the whole thing, just the first few lines are enough). It will help me a lot to investigate the problem. Thanks for your help.'
    },
    {
        author: 'Anonymous at April 09, 2026',
        question: 'I\'m an Arab and love Yu-Gi-Oh, but your card maker doesn\'t support the Arabic language and I really want to make Arabic Yu-Gi-Oh cards becuz my friends can\'t understand english to read the cards I maker',
    },
    {
        author: 'Anonymous at April 09, 2026',
        question: 'If I wasn\'t clear before, the Arabic text is supposed to look like this\n أهلا، انا اتحدث العربية\nInstead it looks like this\nة ي ب ر ل أ  ث د ح ت ا، أ ل ه ا \nPlease fix this\n(Btw the translation is "Hello, I speak Arabic")',
        answer: 'I will try my best. But I don\'t know Arabic and its writing system so it may take sometime 😭. Thanks for your patience.'
    },
    {
        author: 'Anonymous at April 05, 2026',
        question: 'OCG Series 1 and 2 only button from change setting.',
        answer: 'Sorry, I do not have access to the template for older series.'
    },
    {
        author: 'Anonymous at April 05, 2026',
        question: 'Any reason in particular why the Condense tet in the paragraph style tab isn\'t saved or at least defaulted like almost everything else is? It\'s pretty convenient as a feature, or rather I\'ve yet to encounter the use case where less condensation is better.\n\nWhat isn\'t convenient however is how you have to toggle it each time when your load your save file.',
        answer: 'Hi there, I\'m not sure if I fully understand your problem. Do you mean the condense option is not saved when you export the card? From my tests, the condense option is still saved correctly when you export the card, then re-import it later or refresh the page. If you could provide the steps to reproduce the issue (and explain what you expect to happen), it would help me resolve the problem.'
    },
    {
        author: 'Lukas at March 27, 2026',
        question: 'Thanks to the new Utopia overframe card I noticed that the attributes of both spells/ traps aren\'t aligned like the monsters attributes. Is that intentional or an error? (I reported before without the screenshot, sorry).',
        answer: 'Hi there, I\'m not sure I fully understand your feedback, as all attributes (both monsters and spells/traps) appear to be aligned the same way from what I can see. Compared to the Utopia Overframe card, the attribute is slightly larger and misaligned however, which I have already made some updates to it.'
    },
    {
        author: 'Yugiohfann at March 20, 2026',
        question: 'Hello again Lauqerm\nI forgot to mention that the letter "q" also has a similar height issue compared to other letters like the letter "n" while it is in a long card\'s name 😅😅😅',
    },
    {
        author: 'Yugiohfann at March 20, 2026',
        question: 'Hello again Lauqerm, \nThank you for fixing the height issue of the letter "i" before, but now the issue is back with the letter "n" while it is shifted further down the line compared to the other letters in some long card\'s name such as "Gandora-G the Dragon of Destruction", "Dark Magician the Magician of Black Magic", "Dark Magician Girl the Magician\'s Apprentice".... 😭😭😭',
        answer: 'My bad, I have updated the caliberation rule for the letter (again) 😭😭.'
    },
    {
        author: 'Anonymous at March 19, 2026',
        question: 'I am not sure if this is even feasible, but I think it\'d be mighty convenient if there was a feature that allowed you to display the submitted card art mirrored in the card display, to save the bother of mirroring it beforehand.',
        answer: 'Hi, now card artwork / background will allow you to flip the image horizontally / vertically.',
        image: ['https://i.postimg.cc/fT68pVrZ/Screenshot-2026-03-19-at-11-44-37.png'],
    },
    {
        author: 'RedSupernovaDragon at March 17, 2026',
        question: 'Hello again, I have some news that could help you in fixing the "name box shrinking issue". I tried to see if it was a common problem on similar sites; I typed the whole alphabet and the numbers on YGOPro and found out that it does not have such a defect: letters in the name box shrink normally, keeping their ratio and heights. As your site is objectively superior to YGOpro in terms of card making, image quality and UI, I was wondering if you could try something more to fix the issue, particularly on pc but mobile version would be nice too.\nNamely, you could do 3 things:\n1. Taking inspiration by how YGOpro managed to code the compression. To be clear, this is *not* an incitation to plagiarism, just a small comparison; maybe DevTools can show you how they coded that specific feature, so you can see if there is any substantial difference in the lines. IDK, but there must be a reason why their carder displays the right text at any length.\n2. You could simply try a different font file. I assume you uploaded fonts on this site, perhaps the rendering problem is due to the otf / ttf / whatever file itself.\n3. Finally, you could focus on mastering the manipulation of curved strokes, what is currently difficult for you. You managed to fix basically every other letter, at least on PC; on mobile there are still some issues even with E and I, but that may be related to my browser.\n\nI regard this issue as much more fundamental than it seems, since it affects basically every card with a (not so) long name created with your site.\nThere has to be a solution, otherwise it would be really sad to keep this defect. I think that details like this matter, even more than other features. A realistic proxy can have some defects that are not visibile at first glance; those defects do not include a letter O that goes Over the top in the name box, which is one of the first things you read on a card.\n\nI tried to give some suggestions, hoping that my words didn\'t sound too bad or out of place. And I also hope that this problem will be solved sooner or later.\nLooking forward to the next updates!',
        answer: 'Thanks, I know how irritating this problem is, and believe me, I\'ve spent quite a while trying to figure something out over the past years. The cause is very clear, rendering the font in large size causes the problem to appear when they are condensed. I just can\'t find a way to effectively solve it.\nI appreciate your suggestions though, here is what I have done:\n1. Unfortunately, all other card makers (as far as I know) are closed-source, which means I basically cannot access their codebase to see what they are doing at all.\n2. I did try the font from YGOPro card maker and ygocardmaker.net before, but to no avail.\n3. This is my only tactic right now: keep throwing fixes at the wall to see what sticks 😭.\nAnyway, I have issued another experimental fix for now. If you encounter the problem again (which unfortunately is likely), please attach an image of the app (the report dialog has a screencapture function). It may help me a bit when evaluating any future fixes. Appreciate your help.'
    },
    {
        author: 'MaSaHo at March 11, 2026',
        question: 'I recently noticed that Yu-Gi-Oh cards have had several small reformulations throughout the life of the game, which they call “Series”, and your model is equivalent to Series 10 (the current one). Do you have plans to add the older series layouts at some point in the future?',
        answer: 'Hi there, unfortunately that will require access to old series templates as well as a list of changes made over time, which I currently do not have. The app can only support a few limited options (for example, "small" and "large" pendulum frames, or the old position for the "1st Edition" text), but that is about it.',
    },
    {
        author: 'Seamornf at March 09, 2026',
        question: 'Hi! Love the work. I found that because traps in portuguese have the longest name of any attribute currently, the last "A" is getting the shadow from the name border.',
        answer: 'I have updated the issue, thanks for your report.',
    },
    {
        author: 'RedSupernovaDragon at March 07, 2026',
        question: 'Well, it\'s really unlucky for the name box to have those shrinking issues that you cannot fix at the moment. At least the problem was noticed.\nAside from this issue, there is a (very) small UI update you could make: in the frame panel, "Ritual" is currently placed after "Link"; a better position would be between "Effect" and "Fusion", since\n1) Rituals are Main Deck monsters;\n2) they were introduced early along with Fusions;\n3) this "R, F, S, X" order is the most natural, and it\'s found in some cards like the Firewall upgrades..',
        answer: 'Yeah, I\'m not the font maker so I can only have limited control over the font rendering. About your recommendation for the ritual frame, it should have been updated now.',
    },
    {
        author: 'RedSupernovaDragon at March 05, 2026',
        question: 'Thank you very much for making the paragraph box static.\nWonderful fix for the letters! Unfortunately, there are other similar height issue: on "o"/"O", "q", and some of the numbers (namely 1, 2, and 0). When compression is necessary to fit longer names in the box, all of these characters are taller than they should be to fit on a common line.\nIt\'s a really frustrating issue, I know, especially since the font is supposed to be Regular. Thanks in advance for your working on this issue.',
        answer: 'Right now, it is quite difficult for me to handle characters with curved strokes (like the letters O, Q, and the numbers 0, 3, 6, 9), because they actually protrude slightly beyond the normal top/bottom baselines as far as I can investigate. I might double check the bases of numbers 1 and 2, and that may be it. Sorry for the inconvenience.',
    },
    {
        author: 'RedSupernovaDragon at March 04, 2026',
        question: 'Hello again, about the "i"/"I" issue, I tried to write the whole alphabet (upper and lower case) in the name box and I have to report the same issue for "E" and "N", at least from pc version.',
        answer: 'Now this is really getting out of hand 😭. I have issued another fix for this.',
    },
    {
        author: 'RedSupernovaDragon at March 03, 2026',
        question: 'Hello! First off, thank you very much for this cardmaker, I\'m new to custom cards but this  carder has already become my favourite.\nI\'m using the site on pc, and noticed that when you open the "Paragraph Style" section, its width does not stay fixed like the other settings, but it slides to the right until it eventually stops. I was wondering if you could fix this by making it static, since it\'s kind of difficult to select the things you want while they\'re moving.\nThank you again for your work!',
        answer: 'The paragraph panel should have fixed width now.',
    },
    {
        author: 'Yugiohfann at March 03, 2026',
        question: 'Thank you so much for fixing the "i" letter for me, but it seems the issue has been fixed in the Android version, and the PC version still has the "i" letter sometimes positioned higher and sometimes lower 😭😭.',
        answer: 'It\'s okay, at least something is working 😭. If possible, please also send me the report from the app on the bugged browser (it seems you send most of your reports from Chrome on a mobile device). The report will include additional information about your browser that may help me investigate further. Sorry for the inconvenience.',
    },
    {
        author: 'Yugiohfann at March 02, 2026',
        question: 'I use 813x1185 resolution, can you adjust the height of the letter "i" so that it\'s the same height as the other letters in the name box? Thank you.',
        answer: 'I have updated the font a bit, if this does not improve your issue I\'m sorry I cannot do much more to help.',
    },
    {
        author: 'MaSaHo at March 01, 2026',
        question: 'Is there a plan to update the foil border? I mean, adding the rainbow pattern of the new Overframe cards, as well as the assets from the Grand Master version?',
        answer: 'I would love to but right now I am entirely depend on other artists to provide the assets for those first, so I cannot give a clear ETA on that.',
    },
    {
        author: 'LigerrFanArt at Feb 24, 2026',
        question: 'Hello,\nI noticed a formatting issue with italic text in the effect box (Normal Monster text).\nWhen a line starts directly with a parenthesis, for example:\n"(This card is always treated as an "Archfiend" card.)"\nthe italic formatting does not activate properly.\nTo make the italics work, I have to manually add a space before the "(" at the beginning of the line. However, adding this space causes the text to shift\nslightly and the font size to shrink, as the entire text box appears to be recalculated and resized.\nIt seems like the issue may be related to how the parser handles lines beginning with a parenthesis.\nJust reporting it in case it helps improve the tool.\nThanks for your work!\n\nLigerrFanArt',
        answer: 'I have fixed the issue T.T',
    },
    {
        author: 'TheTonyB at Feb 23, 2026',
        question: 'Spell/Trap icon finishes not working with high-res cards.',
        answer: 'I have fixed the issue.',
    },
    {
        author: 'El Kebabini at Feb 17, 2026',
        question: 'The german Attribute for Dark Finsternis is wrong. It\'s too condensed.',
        answer: 'I am sorry but that is the only one that I have access to, I will update it if I can but right now it\'s really hard to get access to attributes for other languages.',
    },
    {
        author: 'Long at Feb 16, 2026',
        question: 'Why did you change the font color? The default text used to be black, but now it’s gray, and I don’t think this change was necessary.',
        answer: 'I am experimenting with a new color based on high-res official proxy from Konami site, so it may get further adjusted to fit the nature of the app. But you can always change it to pure black in Effect > Text Style. Sorry for the inconvenience.',
    },
    {
        author: 'LigerrFanArt at Feb 14, 2026',
        question: 'Hi,\nWhen I disable “best effort render” to get the rainbow effect on my card, it disables ATK / and DEF / in your menu.\nWould it be possible to add a new section next to Foil, with a Rainbow version alongside Gold and Platinum — unless you’re already working on that?\nI had to manually add ATK / and DEF / in Photoshop myself.\n\nThx\nLigerrFanArt',
        answer: 'Now best effort render option will no longer affect ATK / DEF texts (always display as long as there are values).\nFor rainbow foil unfortunately I am entirely dependent on the assets I can find, and currently I have no access to the frame assets needed for it.',
    },
    {
        author: 'Anonymous at Jan 25, 2026',
        question: 'I was thinking it would be nice to have the Rainbow border similar to the Prismatic SR OCG Proxies and the Maximum Gold Premium Rare ones',
        answer: 'I would love to do that, unfortunately I have no access to the frame assets needed.',
    },
    {
        author: 'Gio at Jan 05, 2026',
        question: 'In Trap cards, the words for the card type are very close together because there isn’t enough spacing between the letters (this doesn’t happen in Spell cards). Also, the letter A is slightly taller than the other letters (I haven’t checked if this happens with other letters as well), and the words look a bit uneven.\nIn Monster cards, the line that is right above ATK and DEF is thicker than in the original cards.\nRegards!',
        answer: 'I have updated the font and spacing, as well as reduced the line thickness for ATK/DEF separator for a bit.',
    },
    {
        author: 'TheTonyB at Jan 04, 2026',
        question: 'Hey, it\'s me again.\n\nSorry. I noticed the positioning of the edition text is off and the font is slightly wrong. \n\nWhen comparing to a real card, the edition text is too much to the right, it should be shifted to the left closer to the passcode.\n\nAbout the font being slightly off, It\'s more noticeable in the Italian, Portuguese and Spanish presets of the edition text. Compared to my real PT cards, the "ª" is wrong, it should be higher and be bold and underlined (it\'s not a problem with the text of the presets, it seems to be the font itself).\n\nLooking closer the font actually seems to be different from the real cards. It looks like the shapes of the letters is slightly different. As examples, the top stroke of the loop of the "d" in the real card seems to match the height of the gap betweeen the base of the "i" and the dot, the current font has that stroke matching the height of the base of the "i" right below the gap, making the "d" appear "taller". The shape of the serif of the "c" also looks diferent, but that\'s about what I could notice comparing this to the microscopic text on an actual TCG card\n\nAnd maybe, I\'m not so sure, but in the real cards the font looks slightly thicker too? I might be wrong about this though as it might be the lighting in my room.\n\nThanks in advance!',
        answer: 'I have updated the edition text offset and fix the ordinal letter "ª". As for the font itself, currently there is not much I could do right now as finding another font that matches perfectly is quite hard (at least from what I have access to), so I must leave it as is.',
    },
    {
        author: 'TheTonyB at Dec 30, 2025',
        question: 'Hey, Lauqerm! Thanks for adding the Portuguese atributes and custom edition text! (Korean coming soon? :))\n\nAnyway, I have another suggestion:\nSince there\'s already a legacy placement option in adition to regular placement of the edition text, what if we could have two different edition texts simultaneously, one in each position?\n\nI imagine this may be more complicated to implement, but it would open up more customization potential. I don\'t mind if this feature isn\'t added though. I can just edit the card in photoshop if I want both texts, this is more of a suggestion than a feature request.\n\nAs always, keep up the good work. Your card maker is absolutely GOATED.',
        answer: 'I have received an asset donation for PT attributes; hopefully, there will be another one for KR soon.\nI have also added an option for text below the image\'s left corner. Choosing legacy display will simply switch the positions between it and the edition text.',
    },
    {
        author: 'Anonymous at Dec 30, 2025',
        question: 'I’d like to use the original attributes in Spanish, where the word extends beyond the limits of the sphere, but when I upload my custom attribute the icon gets compressed and flattened. I designed the attributes from the original Spanish cards in case you’d like to replace them. I’ve also noticed that the Effect Monster card color is a slightly darker shade than the original ones. Here is the link with the attribute icons and the different card frame types, in case you’d like to review it. Thank you, and congratulations—this is the best Card Maker I’ve tried: \nhttps://we.tl/t-niKReItUvF\n\n*If you would like me to modify the attributes to a specific resolution or dimensions, or help you with others languages you can write to me at giohesse7@gmail.com',
        answer: 'Custom attribute will now respect the image\'s ratio when resizing so it no longer get stretched, I also tried some heuristic approach to ensure that it will be at correct position to avoid more complicated manual placement.\nFor the effect monster background though currently I must leave it as is, but thanks for your report.',
    },
    {
        author: 'Anonymous at Dec 26, 2025',
        question: 'There is an error with the vowel accent marks in Spanish (e.g., á, é, í, ó, ú). It appears that the font does not support the Spanish language, as the accented characters look completely different from the original font. Could you please fix the font for this language?',
        answer: 'I have tweaked the font a bit, hopefully it looks better now.',
    },
    {
        author: 'Ebrahim at Dec 24, 2025',
        question: 'An option to maybe reduce the size of the "Edition" section similarly the LIMITED EDITION tag.',
        answer: 'It is a bit cumbersome so for now I will just limit the section\'s maximum width, the text should auto compress if it is too long.',
    },
    {
        author: 'Blake at Dec 23, 2025',
        question: 'Did you use boundless cause I’m trying to make the object the image go over the card.',
        answer: 'Yeah boundless layout is the main option to use. But the hard thing here is that you need a transparent artwork to combine with it to make a proper overframe card, which the app cannot help.\nIn any case I plan to readjust the option a bit for more clarity, and also add sample cards for easy demonstration.',
    },
    {
        author: 'Ebrahim at Dec 23, 2025',
        question: 'when I click on the xyz background template the 1st Edition text is in black not white and it\'s hard to see please fix immediately.',
        answer: 'It\'s done, the text should display properly now.',
    },
    {
        author: 'A-Rex at Dec 22, 2025',
        question: 'Me gustaría poder colocar 1a edición\nPero en su lugar aparece 1st Edition\nQuisiera poder poner manualmente eso.',
    },
    {
        author: 'Ralph at Dec 22, 2025',
        question: 'quisiera poner la marca 1a edición\npero en su lugar pone 1st edition\nme gustaría poder al menos colocarla manualmente.',
        answer: 'I have implemented a customizable edition text with predefined options, you may try it now.',
    },
    {
        author: 'Blake at Dec 21, 2025',
        question: 'When are you going to be adding the overframe rare?',
        answer: 'With Layout options the app is already able to create cards with extended art (see attached image), but I will need to tweak some behaviors so it looks more correct.\nGrandmaster Rare however is a different story, as it use an entirely different set of layers and I can only wait for talented artists to extract them.',
        image: ['https://i.imgur.com/a6ZlmEg.png'],
    },
    {
        author: 'Blake at Dec 18, 2025',
        question: 'I can’t download the card with a new attribute.',
    },
    {
        author: 'Blake at Dec 18, 2025',
        question: 'It won’t let me upload the card with a custom attribute.',
        answer: 'Hi there, the app will now correctly show what is happening. In short, this is a security feature of your browser (not the app) that protect you from potential dangers of the image link, so you must manually download the image.',
    },
    {
        author: 'TOVYA at Dec 13, 2025',
        question: 'Chào bạn, bạn có thể thêm vào hướng dẫn cách chạy project này của bạn bằng Docker trong README.md không á?',
        answer: 'Done nha.',
    },
    {
        author: 'Anonymous User at Dec 13, 2025',
        question: 'would it be possible to add the ability to upload custom attribute icons?',
        answer: 'Right now I can only support using external link for attribute, so you can upload your custom attribute icon to an image hosting service (e.g., imgur) and use the link in the attribute input box.',
        image: ['https://i.postimg.cc/cJMFW3M1/image.png'],
    },
    {
        author: 'TheTonyB at Dec 12, 2025',
        question: 'I noticed Korean and Portuguese are missing from Attributes languages. Can you add those? Specially portuguese which is my main language.\nCould you also add other language options to the "1st Edition"/"Limited Edition" text or allow for a custom text?\nThanks and keep up the great work!',
        answer: 'Hi there, unfortunately I have no access to those language sprites, so I cannot add them at the moment (somehow Yugipedia does not have attributes in Portugese and Korean even though they have the rest of official supported languages).',
    },
    {
        author: 'Anonymous User at Dec 04, 2025',
        question: 'Hello! I\'ve noticed there\'s a problem with these 3 new cards :\nMagnet Warrior Σ－\nMagnet Warrior Σ＋\nMagnet Warrior Ω+\n\nI\'ve noticed that Konami is using new characters, and unfortunately, they\'re not displaying correctly for creating cards. Could you please fix this?\nThanks in advance.\nLigerrFanArt',
        answer: 'Because those cards do not have an offical TCG version yet, so I will just import OCG font for this case.',
    },
    {
        author: 'I have assets to donate! at Oct 23, 2025',
        question: 'Konami\'s new Genesys card searcher initially had high-resolution renders of all cards. I snagged a few before they "fixed" it (now their images are low-res again...) and used them to correct all the card frames, bevels, level stars, text boxes, fonts, and even text colors. I\'m talking major corrections that took me hours since I\'m not very efficient in Photoshop.\nAt the very least, your current Spell and Synchro frames need updating. Not only are the colors off, but there\'s actually an artifactual defect running across the entire right edge that you inherited from 9558able\'s frames (it\'s actually on all of them, but most visible on the Spell frame).\nAs far as I can tell, my updated assets now produce the most accurate proxies anywhere. I would like to donate them! I don\'t see a way to email you, but please email me at *******88@gmail.com if you\'re interested.\nI can reply with specifics and send you some comparisons.',
        answer: 'Hi there, thanks for your generosity. I have already emailed you at Oct 24, hopefully I can make some good use out of it.',
    },
    {
        author: 'Anonymous User at Oct 08, 2025',
        question: 'Missed you so much bro its been a month',
        answer: 'Me too, me too.',
    },
    {
        author: 'Anonymous User at Sep 28, 2025',
        question: 'For some reason, the border changes depending on the card type even though it\'s set to Default',
        answer: 'It seems like the card border is not loaded yet, so it exposes the underlying frame. I have replicate your card but does not see the same issue, does the problem still persist?',
    },
    {
        author: 'Anonymous User at Sep 26, 2025',
        question: 'hi m8. luv your work. i was thinking about two things. maybe 1 option for anime cards like in Vrains. another option to adjust the colour and saturation of the card frame. thks again for your work',
        answer: 'Hi there, currently I do not have time needed for new templates, but for the color option, have you checking out the Advanced Layout option? If will allow you to change current frame\'s color at will, which seem suitable for your use-case.'
    },
    {
        author: 'Elttaest the Master of Duels at Sep 18, 2025',
        question: 'Hi. Love your work, just wondering - with Elttaes, the Master of Duels and Dragon of Illumination, Sanctuary\'s Shield, shouldn\'t we have enough data to make Rush Duel cards in English as well? The font seems the same in both English and Japanese. And the card name seems the same used in TCG, although I can\'t really make out what the Japanese font is. Sorry again for this. Just curious. Thanks for your time',
        answer: 'Hi there, you are right that both cards can be used as a template for Rush Duel cards, but the main problem before the template itself is that currently I don\'t have enough resources for such project right now, so I can\'t promise anything at this moment. I will keep this in mind and see if I can do it in the future.',
    },
    {
        author: 'Armando Giordano at Sep 06, 2025',
        question: 'Thank you for your quick response and for your astonishing work with the Carder. Yes, I am using an iPad and a phone, and, with both devices, when I click on the Download button, it just shows "Saving..." for a second, then no Download starts. I am now on a computer and it works great with left click and "Save as", though it would be nice to be able to use it on mobile.',
    },
    {
        author: 'Armando Giordano at Sep 06, 2025',
        question: 'Sorry for second report in a row! I noticed you asked me specific questions. 1 The App does NOT freeze when trying to download on iPad and Android phone. Just no download starts. 2 The problem was immediately experienced because I discovered the Carder just yesterday.',
        answer: 'Now it\'s a bit strange; usually, if the export process encounters an error, an explicit message will be displayed. In this case, if the download process is already running but no files are downloaded, it could be that your mobile browser is blocking the automatic download due to some advance security settings. All mobile devices I have tested so far do not exhibit the same issue. I will try to investigate this further, but chances are I won\'t be able to resolve it if I cannot reproduce the issue. Sorry for the inconvenience.',
    },
    {
        author: 'Armando Giordano at Sep 06, 2025',
        question: 'Hello! I am loving your work. I hope my issue is not because of ignorance, but it seems like it\'s not possible to download cards as images.',
        answer: 'Hi there, based on the report it seems that you are using an iPad. I don\'t have an iPad to test right now, but could you please provide me some more information?\n1. When you click the Download button, does anything happen? Does the app freeze or it just not doing anything?\n2. Is the problem just appear recently, or it never worked in the first place?',
        image: ['https://i.postimg.cc/Y2fjyvV2/image.png'],
    },
    {
        author: 'Rush Duel at Jun 22, 2025',
        question: 'This card maker is amazing! Have you ever consider doing a rush duel section as well?',
        answer: 'I do want to create a similar editor for Rush Duel cards, but it will require a significant amount of effort that I currently lack. Additionally, since there is no official adaptation of Rush cards for TCG, doing this now risks a considerable incompatibility issue in the future.',
    },
    {
        author: 'Maya at May 23, 2025',
        question: 'I\'d like to make a request, is it possible to put a SPEED DUEL watermark in EVERY card types in the description area like the Speed Skill type when it is set to speed duel? thank you so much. Appreciate your lovely cardmaker',
        answer: 'I will try, but this is pretty hard to do to be honest, don\'t keep your hope up.',
    },
];
export const QuestionAndFeedback = () => {
    const language = useLanguage();
    const [visible, setVisible] = useState(false);
    const [faqReminder, setMemoizedReminder] = useNotification('faqReminder');
    const [feedbackReminder, setFeedbackReminder] = useNotification('feedbackReminder');
    const [animating, setAnimating] = useState(() => {
        if (faqReminder !== currentReminder || feedbackReminder !== true) return true;
        return false;
    });
    /** Retain the highlighting for a whole session */
    const [highlighting, setHighlighting] = useState(() => {
        if (faqReminder !== currentReminder) return true;
        return false;
    });

    useEffect(() => {
        if (faqReminder !== currentReminder) {
            if (import.meta.env.APP_VERSION) setMemoizedReminder(currentReminder);

            setTimeout(() => {
                setAnimating(false);
            }, 8000);
        }
    }, [setMemoizedReminder, faqReminder]);

    useEffect(() => {
        if (feedbackReminder !== true) {
            setFeedbackReminder(true);
            notification.info({
                message: language['faq.reminder.message'],
                description: language['faq.reminder.description'],
                duration: 10,
                onClose: () => {
                    setAnimating(false);
                }
            });
        }
    }, [feedbackReminder, language, setFeedbackReminder]);

    return <>
        <FaqButtonLabel
            id={FAQ_BUTTON_ID}
            $animating={animating}
            $highlighting={highlighting}
            onClick={() => {
                setVisible(cur => !cur);
                setHighlighting(false);
            }}
        >
            {language['faq.button.label']}
        </FaqButtonLabel>
        <Modal width={600} visible={visible} onCancel={() => setVisible(false)} footer={null}>
            <Tabs>
                <Tabs.TabPane key="feedback" tab={language['faq.feedback.tab']}>
                    <div><i>{language['faq.feedback.stale']}</i></div>
                    <div><i>Last update: {currentReminder}</i></div>
                    <div><b><i>I'm swamped by my IRL job during the last two months, so sorry for the late reply! This project is not dead (yet).</i> 🥲</b></div>
                    <br />
                    {feedbackList.map(({ author, question, answer, image }, index) => {
                        return <Quote key={index} author={author} question={question} image={image}>
                            {answer}
                        </Quote>;
                    })}
                </Tabs.TabPane>
                <Tabs.TabPane key="faq" tab={language['faq.questions.tab']}>
                    {[
                        {
                            question: language['faq.questions.pendulum-opacity.question'],
                            answer: language['faq.questions.pendulum-opacity.answer'],
                        },
                        {
                            question: language['faq.questions.rush-duel.question'],
                            answer: language['faq.questions.rush-duel.answer'],
                        }
                    ].map(({ question, answer }, index) => {
                        return <Quote key={index} question={question}>
                            {answer}
                        </Quote>;
                    })}
                </Tabs.TabPane>
            </Tabs>
        </Modal>
    </>;
};
