### COALESCE কেন ব্যবহার করা হয়?

- একটা প্যরার মধে লেখ।05:12Claude responded: COALESCE হলো PostgreSQL এর একটি built-in function যেটা দেওয়া লিস্ট থেকে প্রথম non-NULL মানটি রিটার্ন করে। ধরো একটা users টেবিলে কারো phone নাম্বার NULL, সেক্ষ…COALESCE হলো PostgreSQL এর একটি built-in function যেটা দেওয়া লিস্ট থেকে প্রথম non-NULL মানটি রিটার্ন করে। ধরো একটা users টেবিলে কারো phone নাম্বার NULL, সেক্ষেত্রে COALESCE(phone, email, 'No Contact') লিখলে এটা আগে phone চেক করবে, NULL হলে email চেক করবে, সেটাও NULL হলে 'No Contact' দেখাবে। মূলত NULL মানের কারণে output খালি বা calculation ভুল হওয়া থেকে বাঁচাতেই COALESCE ব্যবহার করা হয়।

- ডাটা আপডেটের ক্ষেত্রে COALESCE অনেক কাজের, কারণ অনেক সময় user সব field আপডেট না করে শুধু একটা বা দুটো field পাঠায়। তখন UPDATE query তে COALESCE(নতুন*মান, পুরনো*মান) লিখলে — নতুন মান আসলে সেটা বসবে, আর না আসলে (NULL হলে) পুরনো মানটাই ঠিকঠাক থাকবে।
