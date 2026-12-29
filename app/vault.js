'use strict';
const VAULT_GROUPS = {I:'Single salto vaults with complex twists',II:'Handspring salto vaults with or without simple twists, and all double salto fwd.',III:'Handspring sideways and Tsukahara vaults with or without simple twists, and all double salto bwd.',IV:'Round off entry and single salto vaults with complex twists'};
const VAULT_ROWS = `
I|101|2.4|Hdspr. tucked 1/2t. (Cuervo t.)
I|102|2.8|Hdspr. tucked 1/1t. (Cuervo t. w. 1/2t.)
I|103|3.2|Hdspr. tucked 3/2t. (Kroll)
I|104|3.6|Hdspr. tucked 2/1t. (Canbas)
I|107|2.8|Hdspr. piked (Cuervo p.)
I|108|3.2|Hdspr. piked 1/1t.
I|109|3.6|Hdspr. piked 3/2t.
I|113|3.6|Hdspr. str. 1/2t. (Cuervo str.)
I|114|4.0|Hdspr. str. 1/1t. (Cuervo str. 1/2t.)
I|115|4.4|Hdspr. str. 3/2t. (Lou Yun)
I|116|4.8|Hdspr. str. 2/1t. (Cuervo str. 3/2t.)
I|117|5.2|Hdspr. str. 5/2t. (Yeo 2)
I|118|5.6|Hdspr. str. 3/1t. (Yang Hak Seon)
I|119|2.4|Tsuk. tucked 1/1t. (Kasamatsu)
I|120|2.8|Tsuk. tucked 3/2t.
I|121|3.2|Tsuk. tucked 2/1t. (Barbieri)
I|122|3.6|Tsuk. tucked 5/2t.
I|125|3.6|Tsuk. str. 1/1t.
I|126|4.0|Tsuk. str. 3/2t.
I|127|4.4|Tsuk. str. 2/1t. (Akopian)
I|131|4.8|Tsuk. str. 5/2t. (Driggs)
I|132|5.2|Tsuk. str. 3/1t. (Lopez)
I|133|5.6|Tsuk. str. 7/2t. (Yonekura)
II|201|1.2|Handspring
II|202|1.4|Hdspr. 1/2t.
II|203|1.6|Hdspr. 1/1t.
II|204|1.8|Hdspr. 3/2t.
II|205|2.0|Hdspr. 2/1t.
II|206|2.2|Hdspr. 5/2t. (Tsygnkov)
II|207|2.0|Hdspr. tucked
II|213|2.4|Hdspr. piked
II|219|3.2|Hdspr. str.
II|225|4.8|Hdspr. dbl. salto (Roche)
II|226|5.2|Roche 1/2t. (Dragulescu)
II|228|5.2|Hdspr. 1/2t. bwd. (Zimmerman)
II|231|5.2|Hdspr. dbl. piked (Blanik)
II|232|5.6|Dragulescu piked (RI Se Gwang 2)
III|301|1.2|Hdspr. sw. 1/4t.
III|302|1.4|Hdspr. 3/4t.
III|303|1.6|Hdspr. sw. 5/4t.
III|307|1.8|Tsuk. tucked (Tsukahara)
III|308|2.0|Tsuk. piked
III|309|2.0|Tsuk. tucked 1/2t.
III|313|2.8|Tsuk. str.
III|314|3.2|Tsuk. str. 1/2t.
III|319|4.8|Tsuk. dbl. tucked (Yeo)
III|320|5.2|Tsuk. dbl. piked (Lu Yu Fu)
III|321|5.6|Tsuk. dbl. 1/1t. (Ri Se Gwang)
IV|401|2.4|Yur. tucked 1/1t.
IV|402|2.8|Yur. tucked 3/2t.
IV|403|3.2|Yur. tucked 2/1t.
IV|404|3.6|Yur. tucked 5/2t.
IV|405|3.6|Yur. str. 1/1t.
IV|406|4.0|Yur. str. 3/2t.
IV|407|4.4|Yur. str. 2/1t.
IV|408|4.8|Yur. str. 5/2t. (Shewfelt)
IV|409|5.2|Yur. str. 3/1t. (Shirai, KIM Hee Hoon)
IV|410|5.6|Yur. str. 7/2t. (Shirai 2)
IV|413|2.6|Rou. off, 1/2t. tucked 1/2t.
IV|414|3.0|Rou. off, 1/2t. piked 1/2t. (Nemov)
IV|415|3.8|Rou. off, 1/2t. str. 1/2t. (Hutcheon)
IV|416|4.2|Rou. off, 1/2t. str. 1/1t.
IV|417|4.6|Rou. off, 1/2t. str. 3/2t.
IV|419|5.0|Rou. off, 1/2t. str. 2/1t.
IV|420|5.4|Rou. off, 1/2t. str. 5/2t. (Li Xiao Peng)
V|501|1.2|Rou. off, hdspr. bwd.
V|502|1.4|Rou. off, hdspr. bwd. 1/2t.
V|503|1.6|Rou. off, hdspr. bwd. 1/1t.
V|507|1.8|Rou. off, tucked salto (Yurchenko)
V|508|2.0|Yur. tucked 1/2t.
V|509|2.0|Yur. piked
V|510|2.8|Yur. str.
V|511|3.2|Yur. str. 1/2t.
V|513|1.4|Rou. off, 1/2t. hdspr.
V|514|1.6|Rou. off, 1/2t. hdspr. 1/2t.
V|515|1.8|Rou. off, 1/2t. hdspr. 1/1t.
V|516|2.2|Rou. off, 1/2t. tucked
V|517|2.6|Rou. off, 1/2t. piked
V|518|3.4|Rou. off, 1/2t. str.
V|519|4.8|Yur. dbl. tucked (Melissanidis)
V|520|5.2|Yur. dbl. piked (Yang Wei)
V|521|5.0|Rou. off, 1/2t. dbl. salto
V|522|5.6|Yur. salto bwd tucked 1/1t. (Olfati)
`.trim().split('\n').map(line=>{const [sourceGroup,number,value,name]=line.split('|');return {sourceGroup,group:sourceGroup==='V'?'IV':sourceGroup,number:Number(number),value:Number(value),name}});
