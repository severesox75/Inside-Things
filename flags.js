'use strict';
/* Flags: what each one looks like, how to remember it, and which ones must never be offered against each other.
   Each line is code | layout | colours in words | how to remember it.
   Layouts: flags sharing a letter can look the same if you can't tell the colours apart, so they're never put in the same question.
   h bands across, v bands up and down, t triangle at the pole, g diagonal, s one star, d one disc, c crescent, n Nordic cross, u Union Jack in the corner,
   k stripes with a corner box, j plain with a corner box, q one upright band beside bands across, b two halves side by side, x diagonal cross, z zigzag edge, o quarters, m map
   Every flag with a layout letter needs its colours in words, which are shown under it. The pictures are flags.webp (small) and flags-big-0 to 13.webp */
const FLAGT=Object.fromEntries(`
AF|v|Black, red, green, with a white emblem|A mosque sits in the white emblem. The UN still flies this one, but the Taliban, who run the country, use a white flag with black writing.
AL|||A black eagle with two heads on red. Albanians call their country Shqipëri, often explained as "land of the eagles".
DZ|bc|Green, then white, with a red crescent and star|Half green, half white, with a red crescent and star sitting right on the join.
AD|v|Blue, yellow, red, with a coat of arms|Blue and red from France, yellow and red from Spain, which are its two neighbours. The shield tells it from Romania and Chad.
AO|h|Red over black, with a yellow emblem|Half a cogwheel, a machete and a star. They stand for factory workers, farmers and progress.
AG|||A sun rising out of a black sky, inside a big V. The V is for victory.
AR|h|Sky blue, white, sky blue, with a gold sun|The sun has a face. It's the Sun of May, named for the revolution of May 1810.
AM|h|Red, blue, orange|The bottom band is orange, sometimes called apricot. By law it stands for creative, hard-working people.
AU|u|Dark blue with white stars|Six white stars: a big one under the Union Jack, plus the five of the Southern Cross. New Zealand has four, and they're red.
AT|h|Red, white, red|Legend says a duke's white coat was soaked in blood, except under his belt. Latvia is close, but darker with a thin white band.
AZ|hc|Sky blue, red, green, with a white crescent and star|Three bands with a crescent and an eight-pointed star in the middle.
BS|t|Aqua, gold, aqua, with a black triangle|Gold sand between two bands of clear sea.
BH|z|White, then red|The zigzag has five white points, for the five pillars of Islam. Qatar has nine and is maroon.
BD|d|Green with a red disc|Japan's layout on green. The disc is a little left of centre, so it looks centred when the flag is flying.
BB|v|Blue, gold, blue, with a black trident|Sea, sand, sea. The trident's handle is broken off, for the break from British rule.
BY|q|White and red pattern at the pole, then red over green|The strip by the pole is a traditional woven pattern, like embroidered cloth.
BE|v|Black, yellow, red|The same three colours as Germany, but standing upright and in another order: black, yellow, red.
BZ|||Two men and a mahogany tree inside a ring of 50 leaves. It's one of very few national flags with people on it.
BJ|q|Green at the pole, then yellow over red|Green stands up by the pole, with yellow lying on top of red.
BT|||A white dragon across yellow and orange. Bhutan's own name, Druk Yul, means Land of the Thunder Dragon.
BO|h|Red, yellow, green, with a coat of arms|Red, yellow and green lying down, with a llama and a mountain in the small coat of arms.
BA|||A yellow triangle with a line of white stars that runs off both ends, as if it goes on forever.
BW|h|Light blue, thin white, black, thin white, light blue|Blue for rain, in a very dry country. Even the money is called rain: pula.
BR|||A starry globe in a yellow diamond on green. The stars show the sky over Rio de Janeiro on the morning of 15 November 1889.
BN|g|Yellow, with white and black slashes and a red crest|Yellow is the sultan's colour. A white and a black slash run behind the red crest.
BG|h|White, green, red|Russia's flag with green in the middle in place of blue.
BF|hs|Red over green, with a yellow star|Just two bands with one yellow star in the middle.
BI|x|White cross, with red and green gaps and three red stars|A white diagonal cross with three stars in the middle, for unity, work and progress.
KH|h|Blue, red, blue, with a white temple|The temple is Angkor Wat. Hardly any other national flag shows a real building.
CM|vs|Green, red, yellow, with a yellow star|Green, red, yellow standing up, with one star in the middle. Senegal's star is green, and its middle band is yellow.
CA|v|Red, white, red, with a red maple leaf|The maple leaf. It only dates from 1965. Before that Canada used a red flag with the Union Jack.
CV|h|Dark blue, with white and red stripes and yellow stars|Ten stars in a ring for the ten main islands, on an ocean blue background.
CF|||Four bands lying down, with one red band standing up through them. It mixes the French colours with green and yellow.
TD|v|Blue, yellow, red|Almost exactly the same as Romania's. Chad's blue is a shade darker, and that's the only difference.
CL|j|Blue box with a white star, then white over red|One star in a blue corner. White for Andes snow, red for blood spilled for independence.
CN|s|Red with yellow stars|One big star with four small ones curved around it, all tucked in the top corner.
CO|h|Yellow, blue, red, with yellow taking up half|The top band is as deep as the other two put together. Ecuador is the same with a big coat of arms.
KM|tc|Yellow, white, red and blue bands, with a green triangle|Four bands and four stars, one of each for every island it claims. The fourth, Mayotte, is run by France.
CR|h|Blue, white, red, white, blue|The red middle band is double depth. Thailand has the same pattern with the red and blue swapped.
HR|h|Red, white, blue, with a red and white chessboard|The chessboard shield. Croatia's football shirts use the same red and white squares.
CU|t|Blue and white stripes, with a red triangle and white star|One star in the triangle: La Estrella Solitaria, the lone star.
CY|m|White with a copper-coloured map|The island itself, in copper, over two olive branches. The word copper comes from the name Cyprus.
CZ|t|White over red, with a blue triangle|Czechoslovakia's old flag. When the country split in 1993, the Czechs kept it.
DK|n|Red with a white cross|One of the oldest flags still in use. Legend says it fell from the sky during a battle in 1219.
DJ|t|Light blue over green, with a white triangle and red star|The star is for unity, and for Djibouti being one of five places where Somali people live.
DM|||A parrot in the middle. It's the sisserou, found only on this island, and one of the few bits of purple on any national flag.
DO|o|Blue and red quarters, split by a white cross|Quarters of blue and red with a tiny open Bible in the middle.
CD|g|Sky blue, with a red slash edged in yellow, and a yellow star|One yellow star in the corner over a red slash. Its small neighbour Congo has the slash but no star.
EC|h|Yellow, blue, red, with a large coat of arms|A condor spreads its wings over the shield. Without it, this is close to Colombia's flag.
EG|h|Red, white, black, with a gold eagle|The Eagle of Saladin sits in the middle. Yemen is the same with nothing on it, and Iraq has green writing.
SV|h|Blue, white, blue, with a coat of arms|The small emblem is a triangle inside a green wreath and a ring of words. Nicaragua is nearly the same, without the wreath.
GQ|th|Green, white, red, with a blue triangle|A silk-cotton tree on a small shield, with a blue triangle for the sea that joins the islands to the mainland.
ER|t|Green over light blue, with a red triangle|The red triangle runs the whole way across, holding a gold olive branch inside a wreath.
EE|h|Blue, black, white|Blue for the sky, black for the soil of the homeland, and white for purity, or for snow and birch bark.
SZ|h|Blue, yellow, red, yellow, blue, with a shield|A black and white ox-hide shield lying on its side, with two spears and a staff.
ET|h|Green, yellow, red, with a star on a blue disc|Many African flags borrowed green, yellow and red from Ethiopia, which was hardly colonised. The blue disc is the giveaway.
FJ|u|Light blue, with a shield|Light blue for the Pacific. The shield has sugar cane, a coconut palm, bananas and a dove.
FI|n|White with a blue cross|Blue for thousands of lakes, white for snow.
FR|v|Blue, white, red|The Tricolore. Blue and red are the colours of Paris, with the king's white in between.
GA|h|Green, yellow, blue|Forest, then the equator, then sea. The equator really does run through Gabon.
GM|h|Red, blue, green, split by thin white lines|The blue middle band is the Gambia River, which the whole country is wrapped around.
GE|||One big red cross with four little ones in the corners. A medieval design, brought back in 2004.
DE|h|Black, red, gold|Black, red and gold were the colours of the 1848 revolution, which wanted one free Germany.
GH|hs|Red, yellow, green, with a black star|The black star of African freedom. The football team is called the Black Stars.
GR|k|Blue and white stripes, with a white cross|Nine stripes. A popular story says one for each syllable of "Freedom or Death" in Greek.
GD|||A small nutmeg on the left. Grenada is known as the Island of Spice.
GT|v|Sky blue, white, sky blue, with a coat of arms|Sky blue, white, sky blue, standing up for two oceans with land between. The bird on it is the quetzal, which is also the money.
GN|v|Red, yellow, green|Mali's flag in reverse: Guinea starts with red at the pole, Mali starts with green.
GW|qs|Red at the pole with a black star, then yellow over green|A black star on an upright red band. The design came from the party that fought for independence.
GY|t|Green, with a yellow arrowhead and a red triangle|It's nicknamed the Golden Arrowhead, for the country's mineral wealth.
HT|h|Blue over red, with a coat of arms|The story goes that a rebel leader tore the white out of the French flag, and the two pieces left were sewn together.
HN|h|Blue, white, blue, with five blue stars|Five stars for the five countries that were once one Central American republic. It went back to dark blue in January 2026.
HU|h|Red, white, green|Italy's colours lying down, with red on top. Often read as strength, faithfulness and hope.
IS|n|Blue with a red cross edged in white|Red for lava, white for ice, blue for the sea around it. Norway has the same pattern, with red and blue swapped.
IN|h|Saffron, white, green, with a blue wheel|The wheel is the Ashoka Chakra, with 24 spokes. Niger looks close, but has a plain orange disc.
ID|h|Red over white|The same design as Monaco's, only longer in real life. Poland is the other way up.
IR|h|Green, white, red, with a red emblem|The edges of the white band hold the words "God is great", written 22 times.
IQ|h|Red, white, black, with green writing|The green writing says "God is great". Egypt has an eagle in the same spot.
IE|v|Green, white, orange|Green for Catholics, orange for Protestants, white for peace between them. Ivory Coast is the reverse.
IL|||A blue Star of David between two stripes that come from the Jewish prayer shawl.
IT|v|Green, white, red|France's flag with green in place of blue. The design goes back to Napoleon's time.
CI|v|Orange, white, green|Ireland's flag in reverse. The orange, by the pole, is for the dry savanna in the north, and the green for the southern forest.
JM|x|Gold cross, with green and black gaps|The only country flag with no red, white or blue at all.
JP|d|White with a red disc|The disc is the sun. Japan's own name, Nihon, means where the sun comes from.
JO|t|Black, white, green, with a red triangle and white star|The small star has seven points. Palestine's flag is the same without the star.
KZ|||A gold sun with an eagle gliding underneath, on sky blue, with a pattern down the side.
KE|h|Black, red, green, split by white, with a shield|A Maasai shield and two crossed spears, standing for the defence of freedom.
KI|||A frigatebird flies over the sun as it rises from the sea. Kiribati is one of the first places to see each new day.
XK|m|Blue with a gold map and six white stars|A map of the country under six white stars, one for each of its main ethnic groups.
KW|tq|Green, white, red, with a black block at the pole|The black part is a triangle with its tip cut off, and no other country flag has that.
KG|dc|Red with a yellow sun|Inside the sun is the crossed roof of a yurt, seen from below. The rays were straightened in 2023.
LA|hd|Red, blue, red, with a white disc|The white disc is said to be a full moon over the Mekong River.
LV|h|Dark red, thin white, dark red|A darker, browner red than Austria's, and the white band is only half as deep as the others.
LB|h|Red, white, red, with a green tree|A cedar of Lebanon, famous since ancient times for its timber.
LS|h|Blue, white, green, with a black hat|The hat is a mokorotlo, a woven cone the Basotho people wear.
LR|k|Red and white stripes, with one white star on blue|Like the American flag with a single star. Freed and free-born Black Americans founded the country.
LY|hc|Red, black, green, with a white crescent and star|The black band is double depth. Until 2011 the flag was plain green with nothing on it.
LI|h|Blue over red, with a gold crown|The crown was added after the 1936 Olympics, where Haiti turned up with the same flag.
LT|h|Yellow, green, red|Sun, forest, and blood shed for freedom. Myanmar has the same colours in the same order, with a big star on top.
LU|h|Red, white, light blue|Very close to the Netherlands. Luxembourg's blue is much lighter.
MG|q|White at the pole, then red over green|White stands up by the pole, with red on top of green.
MW|h|Black, red, green, with a red rising sun|Half a red sun coming up on the black band, for a new dawn in Africa.
MY|k|Red and white stripes, with a yellow crescent and star on blue|Fourteen stripes and a star with 14 points, for the states and the federal government.
MV|c|Red, with a green box and white crescent|A white crescent on a green rectangle, with a thick red border.
ML|v|Green, yellow, red|Guinea's flag in reverse: Mali starts with green at the pole. Senegal is the same as Mali with a green star.
MT|b|White, then red, with a cross|The small cross is a real medal, the George Cross, which Britain gave the whole island for bravery in 1942.
MH|g|Blue, with orange and white rays and a white star|Two rays widen as they climb, for the two chains of islands. The star has 24 points.
MR|hc|Red, green, red, with a gold crescent and star|A crescent on its back with a star above. The red bands were only added in 2017.
MU|h|Red, blue, yellow, green|Four equal bands with nothing else: red for independence, blue for the Indian Ocean, yellow for light, green for farming.
MX|v|Green, white, red, with an eagle|An eagle on a cactus eating a snake. In the legend, that sight told the Aztecs where to build their city.
FM|||Four white stars on pale blue, one for each of its four states, set out like the points of a compass.
MD|v|Blue, yellow, red, with an eagle|Romania's colours with an eagle in the middle. The head on the eagle's shield is an aurochs, a wild ox that's now extinct.
MC|h|Red over white|The same design as Indonesia's, but squarer in real life. The colours of the Grimaldi family.
MN|v|Red, blue, red, with a yellow symbol|The stacked symbol by the pole is the soyombo. It includes fire, sun, moon and two fish.
ME|||A gold eagle with two heads, on red with a gold border all the way around.
MA|s|Red with a green star|The star is only an outline, drawn as one looping line with five points.
MZ|t|Green, black, yellow, with a red triangle|Look for the rifle, crossed with a hoe over an open book. It's the only country flag with a modern gun.
MM|hs|Yellow, green, red, with a big white star|One big white star across all three bands. It's from 2010.
NA|g|Blue and green, with a red slash edged in white|A gold sun in the top corner. Its 12 rays are usually said to stand for the country's different peoples.
NR|h|Blue, with a thin yellow line and a white star|A map in disguise: the line is the equator, and the star is Nauru sitting just south of it.
NP|||The only national flag that isn't a rectangle. Two stacked triangles, with a moon and a sun.
NL|h|Red, white, blue|The red began as orange, for William of Orange. Luxembourg is the one with the lighter blue.
NZ|u|Dark blue with red stars|Four red stars with white edges, for the Southern Cross. Australia has six white ones.
NI|h|Blue, white, blue, with a coat of arms|The triangle in the middle has a tiny rainbow. It sits in a ring of words. El Salvador's has a green wreath as well.
NE|hd|Orange, white, green, with an orange disc|A plain orange disc, for the sun. India's flag has a blue wheel there.
NG|v|Green, white, green|Designed by Taiwo Akinkunmi, a student in London at the time. Green for farmland, white for peace and unity.
KP|h|Blue, red, blue, split by white lines, with a red star|A red star in a white disc. It was made less long, with thicker white lines, in 2026: its first change of shape since 1948.
MK|||A yellow sun with eight rays that widen until they hit the edges.
NO|n|Red with a blue cross edged in white|Denmark's flag with a blue cross laid inside the white one. Iceland has the red and blue swapped.
OM|q|Red at the pole, then white, red and green|The emblem in the top corner is a curved dagger, a khanjar, over two crossed swords.
PK|bc|White strip, then green, with a white crescent and star|The white strip is for religious minorities, the green for the Muslim majority.
PW|d|Light blue with a yellow disc|The disc is a full moon over the Pacific. It's set a little towards the pole.
PS|t|Black, white, green, with a red triangle|Jordan's flag is the same with a small white star in the triangle.
PA|o|White, red, blue and white quarters, with two stars|Four quarters and two stars. Blue and red were the two rival parties, white the peace between them.
PG|g|Red over black, split by a diagonal, with a yellow bird|A bird of paradise above the Southern Cross. A 15-year-old schoolgirl, Susan Karike, designed it.
PY|h|Red, white, blue, with a round emblem|The two sides are different. The front has a star in a wreath, and the back has a lion.
PE|v|Red, white, red|Red, white, red, standing up. A legend says it came from flamingos seen by the general who freed Peru.
PH|t|Blue over red, with a white triangle and yellow sun|In wartime it's flown upside down, with red on top.
PL|h|White over red|White on top. Indonesia and Monaco have the same two colours the other way up.
PT|bv|Green, then red, with a coat of arms|Behind the shield is an armillary sphere, a globe made of rings that sailors used to find their way.
QA|z|White, then maroon|Nine white points. In real life it's the longest national flag, more than twice as wide as it's high.
CG|g|Green, yellow, red, split by diagonals|A yellow slash from bottom to top, with green on one side and red on the other. No star, unlike DR Congo.
RO|v|Blue, yellow, red|Nearly identical to Chad's. In the 1989 revolution people cut the communist emblem out and flew it with a hole.
RU|h|White, blue, red|The old flag of the Russian merchant ships. Slovakia and Slovenia add a shield to it.
RW|h|Blue, yellow, green, with a sun|A sun in the top right corner. This flag dates from 2001, a fresh start after the 1994 genocide.
KN|g|Green and red, with a black slash edged in yellow|Two white stars on a black slash. A student, Edrice Lewis, won the contest to design it.
LC|||A triangle within a triangle, for the Pitons: two steep volcanic peaks that rise straight out of the sea.
VC|v|Blue, yellow, green, with three diamonds|Three green diamonds in a V, for Vincent. They're nicknamed the gems of the Antilles.
WS|j|Red, with a blue box and white stars|The Southern Cross in a blue corner box, on red.
SM|h|White over light blue, with a coat of arms|Three towers on the shield, for the three real ones on Mount Titano.
ST|t|Green, yellow, green, with a red triangle|Two black stars, one for each main island.
SA|||The writing is the Islamic statement of faith, so the flag is never lowered to half mast. The sword stands for safety and justice.
SN|vs|Green, yellow, red, with a green star|Mali's flag with one green star in the middle.
RS|h|Red, blue, white, with a coat of arms|Russia's colours the other way up, with a white eagle and a crown.
SC|||Five rays fanning out from the bottom corner, like a hand of cards.
SL|h|Green, white, blue|Hills, then justice, then the harbour. Freetown has one of the biggest natural harbours in the world.
SG|hc|Red over white, with a white crescent and stars|A crescent beside five stars, for democracy, peace, progress, justice and equality.
SK|h|White, blue, red, with a shield|A double cross standing on three blue hills. Slovenia's shield has a white mountain in place of the cross.
SI|h|White, blue, red, with a small shield|The white peak is Triglav, the highest mountain in the country. The shield sits up in the corner.
SB|g|Blue and green, split by a yellow line|Five white stars in the corner, for the five main island groups when it was designed.
SO|s|Light blue with a white star|A star with five points, for the five lands where Somali people live. The blue was inspired by the UN's.
ZA|t|Red and blue, with a green Y, black triangle, white and gold|The Y shape is about paths joining into one. It was adopted in 1994, just before the first election open to everyone.
KR|||A red and blue swirl, for opposites in balance, with four sets of black bars for sky, earth, water and fire.
SS|t|Black, red, green, split by white, with a blue triangle|Like Kenya's bands, with a blue triangle for the Nile and one yellow star. The country is from 2011.
ES|h|Red, yellow, red, with a coat of arms|Chosen in 1785 so ships could be told apart at sea. The yellow band is double depth.
LK|||A gold lion holding a sword. The two stripes beside it stand for the Tamil and Muslim communities.
SD|t|Red, white, black, with a green triangle|Palestine's layout with the colours moved around: here the triangle is green and the top band is red.
SR|hs|Green, white, red, white, green, with a yellow star|A fat red band with one yellow star, for unity between the country's peoples.
SE|n|Blue with a yellow cross|The Nordic cross in gold on blue, matching the old royal arms.
CH|||A plain white cross in the middle of red. In real life it's square, and only Vatican City's is too.
SY|h|Green, white, black, with three red stars|Three red stars in a row. It replaced the old red-topped flag after the government fell in December 2024.
TW|j|Red, with a blue box and white sun|A white sun with 12 rays, for the hours. At the Olympics the team has to use a different flag.
TJ|h|Red, white, green, with a gold crown|A crown under an arc of seven stars. In Persian tradition, seven stands for perfection and happiness.
TZ|g|Green and blue, with a black slash edged in yellow|Tanganyika's green and black joined to the blue of Zanzibar. The name of the country was joined up too.
TH|h|Red, white, blue, white, red|The blue band is double depth. Costa Rica has the same pattern with the red and blue swapped.
TL|t|Red, with black and yellow triangles and a white star|A black triangle over a yellow one. The white star is tilted.
TG|ks|Green and yellow stripes, with a white star on red|Five stripes with a single white star in a red box.
TO|j|Red, with a white box and red cross|A red cross in a white corner. The constitution says the flag can never be changed.
TT|g|Red, with a black slash edged in white|A black slash from top left to bottom right. No other country flag is red with a single slash.
TN|c|Red, with a white disc, red crescent and star|The crescent and star are red, inside a white disc. On Türkiye's flag they're white, with no disc.
TR|c|Red with a white crescent and star|A white crescent and star straight on red. Tunisia puts them inside a disc.
TM|||A stripe of five carpet patterns down the side. Turkmen carpets are famous, and this is among the most detailed flags there is.
TV|u|Light blue with yellow stars|Nine yellow stars for nine islands, laid out roughly like a map of them.
UG|h|Black, yellow, red stripes, twice over, with a bird|A grey crowned crane standing on one leg in a white disc.
UA|h|Blue over yellow|Often seen as blue sky over a field of wheat.
AE|qh|Red at the pole, then green, white and black|The four Arab colours, with red standing up along the pole. Kuwait has a cut-off black triangle there.
GB|||Three crosses in one: England's St George, Scotland's St Andrew and Ireland's St Patrick. Wales isn't in it.
US|k|Red and white stripes, with white stars on blue|Fifty stars for the states now, 13 stripes for the colonies it started with.
UY|k|White and blue stripes, with a gold sun|The Sun of May with a face, as on Argentina's flag, but tucked in the corner. Nine stripes for the first nine departments.
UZ|hc|Blue, white, green, split by thin red lines|A crescent and 12 stars in the top corner, on the blue.
VU|t|Red over green, with a black triangle and a yellow Y|The curl by the pole is a boar's tusk, a sign of wealth. The yellow Y is roughly the shape of the island chain.
VA|b|Yellow, then white, with crossed keys|The keys to heaven, given to St Peter in the Bible. In real life the flag is square.
VE|h|Yellow, blue, red, with an arc of white stars|Eight stars in an arc. The eighth was added in 2006. Its neighbour Colombia has none.
VN|s|Red with a yellow star|One big yellow star right in the middle of red. China's stars are in the corner.
YE|h|Red, white, black|The plain one. Egypt adds an eagle and Iraq adds writing.
ZM|||Nearly all green, with everything pushed to the right: an eagle over three short upright stripes.
ZW|t|Green, yellow, red and black stripes, with a white triangle|The bird is a stone carving found in the ruins of Great Zimbabwe, the old city the country is named after.
`.trim().split('\n').map(s=>{const[k,g,w,t]=s.split('|');return[k,{g,w,t}]}));
/* the same picture to the eye: the clue is a word, since these can't be told apart even with perfect sight */
const FLAGTWIN={TD:'Africa',RO:'Europe',ID:'Asia',MC:'Europe'};
const flagLike=(a,b)=>[...FLAGT[a].g].some(x=>FLAGT[b].g.includes(x));
/* wrong answers: nearby countries, never one that shares a layout */
const flagKin=c=>kin(c).filter(d=>!flagLike(c.k,d.k));
/* the big picture. Each sheet is 5 by 3 flags of 320 by 240, with 4 spare pixels around each so nothing bleeds in from next door */
const flagBig=k=>{const i=LAND[k].i,n=i%15,l=FLAGT[k].w;return`<i class="fb" role="img" aria-label="Flag${l?': '+l:''}" style="background-image:url(flags-big-${Math.floor(i/15)}.webp);background-position:${(n%5*328+4)/13.2}% ${(Math.floor(n/5)*248+4)/5.04}%"></i>`};
