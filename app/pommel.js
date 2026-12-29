'use strict';
const POMMEL_GROUPS = {I:'Single leg swings and scissors',II:'Circles and flairs, spindles, handstands, Kehrswings, Russian wendeswings, flops and combined elements',III:'Travel type elements',IV:'Dismounts'};
const POMMEL_ROWS = `
I|0.1|1|Scissor forward
I|0.1|7|Scissor forward with ½ turn
I|0.1|25|Scissor backward
I|0.1|31|Scissor backward with ½ turn
I|0.2|2|Scissor forward with travel sideways, also with ½ turn
I|0.2|8|Double scissor forward (¼ turn forward and ¼ turn backward)
I|0.2|20|Leg cut or undercut backward through handstand and lower to support with straddle legs
I|0.2|26|Scissor backward with travel sideways, also with ½ turn
I|0.2|32|Double scissor backward (¼ turn forward and ¼ turn backward)
I|0.3|3|Scissor forward with hop sideways from one end to the other (3/3)
I|0.3|9|Double scissor forward (¼ turn forward and ¼ turn backward) with travel sideways
I|0.3|15|Double scissor forward with travel sideways through handstand (Stepanyan)
I|0.3|27|Scissor backward with hop sideways from one end to the other (1–2 to 4–5)
I|0.3|39|Swing backward with ¼ turn through handstand on one pommel, also with ¼ turn after, lower to support with straddle legs, with legs changing
I|0.4|10|Double scissor forward sideways from one end to the other (3/3) (Mikulak)
I|0.4|22|Scissor forward with ¼ turn through handstand on one pommel, lower to support with straddle legs on the other arm, with legs changing (Li Ning / Bryan)
II|0.1|1|Any circle or flair in side support (Thomas)
II|0.1|7|Circles in cross support frontways on end
II|0.1|13|Circles in cross support rearways on end
II|0.1|25|Any ¼ spindle
II|0.1|55|Double rear (Kehr)
II|0.1|73|Schwabenflank
II|0.1|79|Wendeswing forward with ½ turn to front support on the end
II|0.1|85|Russian wendeswing 180° or 270°
II|0.1|91|Russian wendeswing 360° or 540°
II|0.1|97|Russian wendeswing 180° or 270° on the leather, also with travel
II|0.1|103|Russian wendeswing 360° or 540° on the leather
II|0.2|2|Circle in side support outside or between pommels
II|0.2|8|Circles in cross support on 1 pommel, from or to ¼ turn forward
II|0.2|14|Circles in cross support between the pommels
II|0.2|26|Any ½ spindle (Keikha 2)
II|0.2|38|Direct Stöckli A (DSA) on the pommels or pommel between hands
II|0.2|44|Direct Stöckli B (DSB)
II|0.2|56|Kehr with 270° turn on 1 pommel, cross to side support (Sohn technique)
II|0.2|62|Direct Tramlot
II|0.2|68|Reverse Stöckli 180°, or 270° from one pommel, in one circle
II|0.2|74|Czechkehre on the pommels or pommel between hands
II|0.2|92|Russian wendeswing 720° or 900°
II|0.2|104|Russian wendeswing 720° or 900° on the leather
II|0.2|110|Russian wendeswing 180° or 270° on 1 pommel or between pommels
II|0.3|51|Flair or circle through handstand and lower to flair or circle (Tippelt)
II|0.3|57|Kehr with 270° turn on 1 pommel, side to cross support (Bertoncelj)
II|0.3|69|Reverse Stöckli with 270° turn from 2 pommels to cross support on 1 pommel (Bezugo technique, Davtyan)
II|0.3|93|Russian wendeswing 1080° or more
II|0.3|105|Russian wendeswing 1080° or more on the leather
II|0.3|111|Russian wendeswing 360° or 540° on 1 pommel or between pommels
II|0.4|28|Side support, 1/1 spindle with legs straddled inside, max 2 circles
II|0.4|34|Any 1/1 spindle within max 2 circles on the end (Magyar)
II|0.4|40|Direct Stöckli A outside pommels (Keikha 3 / Keikha 6)
II|0.4|52|Flair with hop travel backward through handstand, lower to circles or flairs
II|0.4|58|Kehr with 1/1 turn on 1 pommel (Sohn)
II|0.4|76|Czechkehre outside pommels (Pinheiro)
II|0.4|112|Russian wendeswing 720° or 900° on 1 pommel or between pommels
II|0.5|29|Side support 1/1 spindle to the other side and return, max 2 flairs or circles (Eichorn)
II|0.5|35|1/1 spindle with legs straddled or together on the pommels, max 2 circles (Berki)
II|0.5|71|Reverse Stöckli with 360° turn on 1 pommel (Bezugo)
II|0.5|113|Russian wendeswing 1080° or more on 1 pommel or between pommels
II|0.6|30|Any 1/1 spindle with both pommels between hands, flair or circle (Keikha 1 / 5)
II|0.6|36|Cross support, 1/1 spindle with hands between pommels, max 2 circles (Mousichidis)
II|0.6|54|Reverse Stöckli, DSA or pommel circle through handstand, 3/3 travel, 360° turn to flairs (Busnari)
II|0.6|66|Bertoncelj to Davtyan on one pommel (Manukyan)
II|0.7|60|Bertoncelj to Busnari (Moore)
III|0.1|1|Circles with any travel in side support (1/3), also with ¼ turn
III|0.1|37|Travel backward in cross support from one horse part or pommel to another (1/3)
III|0.2|2|Circles with any travel in side support (3/3)
III|0.2|8|Circles with any hop travel in side support (1/3)
III|0.2|14|Travel forward or backward with ¼ spindle to side support on 2 pommels
III|0.2|32|Travel forward in cross support (1/2 or 2/3)
III|0.2|38|Travel backward in cross support (1/2 or 2/3)
III|0.3|3|Any travel in side support (3/3), hands between pommels
III|0.3|9|Circles with any hop travel twice in side support (3/3)
III|0.3|15|All travels with ½ spindle in side support
III|0.3|33|Travel forward in cross support on leather, pommel, pommel, leather (3/3)
III|0.3|39|Travel backward in cross support on leather, pommel, pommel, leather (3/3)
III|0.3|57|Russian wendeswing forward from 1 pommel to the other end without support on or between pommels (Tong Fei)
III|0.3|75|Reverse Stöckli from cross support on end to the far pommel (Romero)
III|0.4|4|Any travel in side support (3/3) over both pommels, also with hop
III|0.4|22|Travel forward 3/3 with ½ spindle from one pommel over the other (Nin Reyes / Titov)
III|0.4|34|Any other travel forward in cross support to the other end (3/3) (Magyar)
III|0.4|40|Any other travel backward in cross support to the other end (3/3) (Sivado)
III|0.4|46|Kehre forward, reverse Stöckli, Kehre forward (Moguilny)
III|0.4|52|Kehre backward, Kehre forward, Kehre backward (Belenki)
III|0.4|58|Russian wendeswing forward from support on end to the other end without support on or between pommels (Tong Fei)
III|0.4|64|From support 1-2, 3/3 travel in Russian type wendeswing with 630° or more turning (Wu Guonian)
III|0.4|70|Any Russian wendeswing with 360° turn and 3/3 travel (Roth)
III|0.4|76|Reverse Stöckli from cross support on one end to the other (Abu Alsoud)
III|0.5|11|From side support beside the pommel, hop over 2 pommels to front support on other end (Yamawaki)
III|0.5|17|End-to-end side travel with 2 × ½ spindle
III|0.5|23|Travel 3/3 over both pommels with ½ spindle (Nin Reyes 2 / Keikha 4)
III|0.5|29|Any 3/3 travel in flairs with 1/1 spindle inside 2 circles (Urzica 2 / Burkhart)
III|0.5|35|Travel forward in cross support over both pommels, also with hop (Driggs)
III|0.5|41|Travel backward in cross support over both pommels, also with hop (Kurbanov / Reid)
III|0.5|59|Russian wendeswing with 360° or more over both pommels, on the leather from cross support (Vammen)
III|0.5|65|Any 3/3 travel in Russian type wendeswing with 720° or more turning with two hands between pommels (Wu Guonian)
IV|0.1|1|On the end, Wende from circle, also Russian 180° or 270° to Wende
IV|0.1|7|On the end, Russian wendeswing 360° or 540°
IV|0.1|13|From side support, wendeswing forward with ½ turn to support followed by Wende
IV|0.2|2|Chaguinian to Wende
IV|0.2|8|On the end, Russian wendeswing 720° or 900°
IV|0.2|20|Circle or flair through handstand, also with ¾ turn, with or without travel
IV|0.3|9|On the end, Russian wendeswing 1080° or more
IV|0.3|15|DSA, reverse Stöckli or circle on one pommel through handstand
IV|0.3|21|Circle or flair with hop travel backward through handstand
IV|0.4|4|From side support on end, circle or flair to handstand and travel 3/3 with 450° or more turn (Kolyvanov)
IV|0.4|10|From pommels, circle with ¼ turn to Russian wendeswing 270° on one pommel to handstand (Dolidze)
IV|0.4|16|DSA with hop backward through handstand on the other end (Jessen / Loos)
IV|0.4|22|180° Russian from one end of the horse to the other end through handstand to dismount, or Bertoncelj through handstand to dismount (Targhetta)
IV|0.5|5|DSA to handstand 3/3 with 450° or more turn
`.trim().split('\n').map(line=>{const [group,value,number,name]=line.split('|');return {group,value:Number(value),number:Number(number),name,letter:'ABCDEFGHIJ'[Math.round(Number(value)*10)-1]}});
