<div align="center">

# Furniture Garden

**A bilingual furniture showroom in Banasree, Dhaka**

[Live demo](https://furniture-garden-banasree.longlatch1025.chatgpt.site/) &nbsp; · &nbsp; [Room ideas](https://furniture-garden-banasree.longlatch1025.chatgpt.site/#ideas) &nbsp; · &nbsp; [Full catalogue](https://furniture-garden-banasree.longlatch1025.chatgpt.site/#catalogue) &nbsp; · &nbsp; [Visit the showroom](https://furniture-garden-banasree.longlatch1025.chatgpt.site/#contact)

<a href="https://furniture-garden-banasree.longlatch1025.chatgpt.site/"><img src="assets/images/bedroom.jpg" width="100%" alt="The Bela cane bed in a sunlit bedroom with walnut panelling and soft linen"></a>

*English & বাংলা · 27 pieces · 10 categories · Prices in BDT*

</div>

## Will it fit?

The [Aranya sofa](https://furniture-garden-banasree.longlatch1025.chatgpt.site/#item/FG-01) is 218 cm wide. What if you have just 210 cm of wall space?

Open **Check the fit in your room** and enter **210 × 300 cm**. The sofa is 8 cm too wide for that wall. Select **Rotate 90°** to see how it fits along the longer wall. The diagram compares floor space only, so leave room for doors and walking paths.

## Explore the collection

| [Living room](https://furniture-garden-banasree.longlatch1025.chatgpt.site/#living) | [Bedroom](https://furniture-garden-banasree.longlatch1025.chatgpt.site/#bedroom) | [Dining](https://furniture-garden-banasree.longlatch1025.chatgpt.site/#dining) |
| :---: | :---: | :---: |
| [![Olive three-seater sofa](assets/images/fg-01.webp)](https://furniture-garden-banasree.longlatch1025.chatgpt.site/#item/FG-01) | [![Walnut bed with a woven cane headboard](assets/images/fg-02.webp)](https://furniture-garden-banasree.longlatch1025.chatgpt.site/#item/FG-02) | [![Round dining table with four chairs](assets/images/fg-03.webp)](https://furniture-garden-banasree.longlatch1025.chatgpt.site/#item/FG-03) |
| Aranya Three-Seater Sofa | Bela Cane King Bed | Nira Round Dining Set |

- **Find a piece.** Search in English or বাংলা by name, room, material or product code. Filter by price and sort the results.
- **Build a shortlist.** Save favourites, revisit recently viewed pieces or print a filtered catalogue as a PDF.
- **Ask the showroom.** Adjust quantities in the cart and select **Review enquiry**. WhatsApp opens a draft with item codes, quantities and an estimated subtotal. You decide when to send it.

> [!NOTE]
> This demo uses AI-generated furniture images and sample prices, dimensions and availability. The showroom confirms orders separately. The site does not process payments or track live inventory.

## Run locally

Download and extract the repository, then open [`index.html`](index.html) in a browser. Keep the `assets` folder beside it so the images and fonts load. No package installation, build step or database is required.

The catalogue works offline. Google Maps and WhatsApp need an internet connection. The browser stores the cart, wishlist, profile, reviews and saved drafts locally on the same device.

## Customise the showroom

| File | What to change |
| --- | --- |
| [`catalog.js`](catalog.js) | Edit `STORE` for showroom details and featured collections. Edit `PRODUCTS` for names, prices, dimensions and stock labels. |
| [`assets/images/`](assets/images/) | Replace the logo, square product photos and room covers. Keep both WebP and JPG versions of each cover. |
| [`app.js`](app.js) | Update the English and Bangla interface text, slideshow, room suggestions and WhatsApp draft. |
| [`style.css`](style.css) | Adjust typography, colours and layouts for mobile and desktop. |
| [`index.html`](index.html) | Update page metadata and the bedroom cover shown while JavaScript loads. |

Keep each product ID unique. Enter dimensions in centimetres as `width × depth × height`, for example `218 × 94 × 83`. The room planner reads the first two values.

<details>
<summary><strong>বাংলা নির্দেশিকা</strong> — ডেমো চালানো, পণ্য বদলানো ও প্রকাশ করা</summary>

### ডেমো দেখুন

ZIP এক্সট্র্যাক্ট করে `index.html` ব্রাউজারে খুলুন। Node, npm, ডেটাবেস বা আলাদা বিল্ডের প্রয়োজন নেই। সব পণ্যের ছবি, কভার, লোগো ও ফন্ট এই প্যাকেজের ভেতরে আছে। Maps, Facebook, WhatsApp ও ইমেইল ব্যবহারে সংশ্লিষ্ট অ্যাপ বা ইন্টারনেট লাগতে পারে।

### GitHub-এ রাখার নিয়ম

1. নতুন বা খালি রিপোজিটরির মূল স্তরে `index.html`, `style.css`, `catalog.js`, `app.js` আর পুরো `assets` ফোল্ডারটি একসঙ্গে রাখুন। ছবির ফাইলগুলোর নাম ও ফোল্ডারের গঠন অপরিবর্তিত রাখুন।
2. ডেমোর জন্য GitHub Pages ব্যবহার করলে Settings → Pages → Deploy from a branch থেকে `main` ও `/(root)` বেছে Save করুন। অন্য শাখায় রাখলে সেই শাখাটি বেছে নিন।
3. GitHub Pages-এর প্রকাশিত সীমা অনুযায়ী বাণিজ্যিক বিক্রয় বা লেনদেন পরিচালনার জন্য উপযুক্ত অন্য হোস্ট বেছে নিন। অনলাইন দোকান চালুর আগে মূল্য ও পণ্যের তথ্য যাচাই করুন।

[GitHub-এর প্রকাশনার নির্দেশনা](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)  
[GitHub Pages ব্যবহারের সীমা](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)

### পণ্য ও যোগাযোগের তথ্য বদলান

- `catalog.js` ফাইলের শুরুতে `STORE` অংশে ফোন, WhatsApp, ইমেইল, Facebook, খোলার সময় ও ঠিকানা পাবেন। WhatsApp নম্বর দেশের কোডসহ শুধু ইংরেজি অঙ্কে লিখুন। দোকানের ঠিকানা ও নম্বর সরবরাহ করা Facebook স্ক্রিনশট থেকে নেওয়া হয়েছে। শোরুমের সময় আবার যাচাই করে নিন।
- `mapQuery` দিয়ে Google Maps-এ ঠিকানা খোঁজা হয়। সুনির্দিষ্ট পিনের জন্য ওই ঘরে যাচাই করা অক্ষাংশ ও দ্রাঘিমাংশ কমা দিয়ে লিখুন। ঠিকানার লেখাও দুই ভাষায় বদলান।
- `PRODUCTS` অংশে পণ্যের কোড দিয়ে খুঁজুন। প্রতিটি পণ্যের আলাদা `id` রাখুন। `price` নিয়মিত দাম এবং `offer` ছাড়ের পরের দাম। ছাড় না থাকলে `offer`-এ 0 লিখুন। সংখ্যায় কমা বা মুদ্রার চিহ্ন দেবেন না।
- `status`-এর মান `available`, `custom` বা `sold` দিন। `size` অংশে সেমিতে প্রস্থ × গভীরতা × উচ্চতা দিন। মাপ মেলানোর সুবিধার জন্য একই × চিহ্ন বজায় রাখুন। ডাইনিং সেটে টেবিলের মাপ ধরা হয়েছে, চেয়ার সরানোর জন্য বাড়তি জায়গা রাখুন।
- পণ্যের নাম ও বিবরণ দুই ভাষায় পরিবর্তন করুন। `image` অংশে ছবির ফাইলের নাম লিখুন। বর্গাকার ছবি `assets/images`-এ রাখলে সবচেয়ে ভালো দেখাবে। নতুন পণ্য যোগ করতে পুরো একটি এন্ট্রি কপি করে আলাদা কোড দিন। পাশাপাশি দুটি এন্ট্রির মধ্যে কমা দিতে হবে।
- `best`, `arrivals`, `popular` তালিকায় কোডের ক্রম বদলালে হোমপেজের তালিকাও বদলাবে। এগুলো নমুনা তালিকা। বিক্রির প্রকৃত পরিসংখ্যানের সঙ্গে সংযুক্ত নয়।
- `offerEnds` ফাঁকা থাকলে অফারের মেয়াদ দেখাবে না। নির্দিষ্ট সময় দিলে সব ছাড়ের জন্য একই মেয়াদ প্রযোজ্য হবে। 
- কভার বদলাতে `assets/images`-এর `bedroom.webp`, `dining.webp`, `living.webp` একই নামে প্রতিস্থাপন করুন। বিকল্প ছবি হিসেবে একই নামের .jpg ফাইলও হালনাগাদ করুন। প্রস্তাবিত অনুপাত ২.৭:১। `app.js`-এ `slides` অংশে সংশ্লিষ্ট পণ্যের কোড ও ব্যানারের লেখা এবং `roomIdeas` অংশে সাজানোর প্রস্তাব আছে। লোগো `logo.webp` ফাইলে আছে।
- সত্যিকারের ছবি ও যাচাইকৃত তথ্য দেওয়ার পরেই `demo`-এর মান `false` করে নমুনা তথ্যের নোট সরাবেন। অন্য কম্পিউটার বা ফোনে পরিবর্তন দেখাতে হালনাগাদ ফাইল হোস্টে প্রকাশ করুন।

### কীভাবে কাজ করে

নাম, উপকরণ বা কোড দিয়ে সার্চ করা যায়। E-Catalogue থেকে ব্রাউজারের প্রিন্ট মেনুতে Save as PDF বেছে নিলে তখনকার নির্বাচিত পণ্যের ক্যাটালগ পাওয়া যাবে। পছন্দের পণ্য, কার্ট, নাম, রিভিউ, সম্প্রতি দেখা পণ্য ও সংরক্ষিত খসড়া শুধু একই ব্রাউজারে থাকে। ব্যক্তিগত ব্রাউজিং বা ব্রাউজারের ডেটা মুছলে সেগুলো হারাতে পারে। প্রোফাইল থেকে স্থানীয় তথ্য মুছতে পারবেন।

কার্টে পণ্য রাখলে আনুমানিক মোট দেখায়। Review enquiry চাপলে তালিকাটি দেখা যায়। Open WhatsApp চাপলে নমুনা দামসহ খসড়া WhatsApp-এ খোলে। ক্রেতা নিজে বার্তা পাঠালে শোরুমে পৌঁছাবে। ডেমোতে কোনো অর্ডার স্বয়ংক্রিয়ভাবে নিশ্চিত হয় না। ওয়েবসাইটে বাস্তব লগইন, লাইভ ইনভেন্টরি, পেমেন্ট গ্রহণ বা সার্ভারে রিভিউ সংরক্ষণ নেই। ঘরের মাপ মেলানোর সুবিধাটি দ্বিমাত্রিক আনুমানিক হিসাব।

ব্যক্তিগত কী, পাসওয়ার্ড বা গ্রাহকের ব্যক্তিগত তথ্য স্ট্যাটিক ফাইলের ভেতরে রাখবেন না।

</details>
