# Customer Questions

---

## Question 1

**From:** marissa@startup.com  
**Subject:** Bad design

Hello,

Sorry to give you the kind of feedback that I know you do not want to hear, but I really hate the new dashboard design. Clearing and deleting indexes are now several clicks away. I am needing to use these features while iterating, so this is inconvenient.

Thanks,
Marissa

---

**Response:**

Hi Marissa,

Thank you for your feedback. I'm sorry to hear the new dashboard layout has made your workflow more difficult. We're always looking to improve the experience and I've passed your comments on to the product team, as this kind of feedback genuinely helps shape future improvements.

In the meantime, here are the quickest ways to access those features:

- To delete an index: Search, select your index, then Manage index > Delete and type DELETE to confirm.
- To clear an index (removes records but keeps your settings): same path, then Manage index > Clear and type CLEAR to confirm.
- You can also delete and clear indices via the API or the Algolia CLI if that better suits your workflow.

For full details on all available methods, you can refer to our documentation here: https://www.algolia.com/doc/guides/sending-and-managing-data/manage-indices-and-apps/manage-indices/how-to/delete-indices

Please don't hesitate to reach out if there's anything else I can help with.

Kind regards, 
Amair

---

## Question 2

**From:** carrie@coffee.com  
**Subject:** URGENT ISSUE WITH PRODUCTION!!!!

Since today 9:15am we have been seeing a lot of errors on our website. Multiple users have reported that they were unable to publish their feedbacks and that an alert box with "Record is too big, please contact enterprise@algolia.com".

Our website is an imdb like website where users can post reviews of coffee shops online. Along with that we enrich every record with a lot of metadata that is not for search. I am already a paying customer of your service, what else do you need to make your search work?

Please advise on how to fix this. Thanks.

---

**Response:**

Hi Carrie,

Thank you for reaching out. I understand this is urgent and I want to help you get this resolved as quickly as possible.

The error `Record is too big` is returned when one or more records exceed your plan's maximum record size limit. Based on what you have described, the metadata you are enriching your records with is likely the cause. To resolve this you will need to reduce the size of your records. Could you share more detail about the metadata fields you are storing? That will help me advise on the best way to bring your records within the size limit as quickly as possible.

Please don't hesitate to reach out in the meantime.

Kind regards, 
Amair

---

## Question 3

**From:** marc@hotmail.com  
**Subject:** Error on website

Hi, my website is not working and here's the error:

`Uncaught ReferenceError: searchkit is not defined`

Can you fix it please?

---

**Response:**

Hi Marc,

Thanks for reaching out. The error `searchkit is not defined` means the Searchkit library hasn't been installed or imported in your project. Could you confirm whether you have Searchkit installed? If not, please let me know how your project is set up and I will help you get it installed and running.

Kind regards, 
Amair
