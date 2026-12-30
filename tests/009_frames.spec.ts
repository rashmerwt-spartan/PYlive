/* iframe learnings 
- is an HTML element that allows embedding another HTML page within the current page
tag : frame, iframe 
frameset --> contains multiple frames 
ex - youtube videos, -payment gateways, advertisments, external web pages.

page.frame(locator) -->not auto waited, not returning promise 
page.frameLocator (locator) -->autowaited , returning promise
page.frames() -- returns all frames

*/


import { test, expect} from '@playwright/test';

test('handle frames', async ({page})=>{

//open the frames application
await page.goto('https://ui.vision/demo/webtest/frames/');

//geting all frame available on the page 
const frames=page.frames()
console.log("no of frames:", frames.length)

//verify total no of frames
expect(frames.length).toBe(7)

//note : Approach 1 :using page.frame() - this approach is not recommended
// page.frame() returns a frame obj. its not having wait and can return null 
// after getting the frame obj, we can locate and interact with elements inside the frame


   const frame1 =page.frame( {url: "https://ui.vision/demo/webtest/frames/frame_1"})



   //page.locator('frameset').locator('frame').nth(0)
   //page.locator("frame[src='frame_1.html']")

   if(frame1)
  {
    await frame1.locator("input[name='mytext1']").fill("Hi Rashmi")

  }
  else {
    console.log("Frame 1 is not available");

  }


  
  //note: Approach 2 : using framelocator()
  //frameLocator()is the recommended approach because it is directly 
  //locates elemnts inside an iframe without creating a frame object 

  const txtName=page.frameLocator("frame[src='frame_1.html']").locator("input[name='mytext1']")
  await txtName.fill("john")





})

