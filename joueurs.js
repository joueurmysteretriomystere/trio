// IMPORTANT : ajouter les clubs et les joueurs À LA FIN seulement. Leur position sert de numéro dans la base Supabase (table joueurs), à mettre à jour en même temps.
// code, nom, sigle, couleur 1, couleur 2, couleur du sigle, motif
const CLUBS=[
["psg","Paris SG","PSG","#12306b","#d8203a","#fff","pal"],["om","Marseille","OM","#fff","#2aa5dd","#12689a","chef"],
["ol","Lyon","OL","#fff","#1b3f94","#d3202f","moitie"],["asm","Monaco","ASM","#e2202c","#fff","#1a1a1a","biais"],
["rma","Real Madrid","RM","#fff","#d9b23c","#3a3277","chef"],["fcb","Barcelone","BAR","#a3123f","#17418f","#ffd23f","raies"],
["atm","Atlético Madrid","ATM","#d3202f","#fff","#1c2f6b","raies"],["mun","Manchester United","MU","#d5151f","#191919","#fff","chef"],
["mci","Manchester City","MC","#79b9e8","#fff","#13294b","pal"],["che","Chelsea","CHE","#1546a0","#1546a0","#fff","uni"],
["ars","Arsenal","ARS","#e01b22","#fff","#fff","bords"],["liv","Liverpool","LIV","#b80f22","#b80f22","#fff","uni"],
["tot","Tottenham","TOT","#fff","#14204a","#14204a","bords"],["juv","Juventus","JUV","#fff","#151515","#d3202f","raies"],
["mil","AC Milan","MIL","#cf1626","#151515","#fff","raies"],["int","Inter Milan","INT","#1553a8","#151515","#fff","raies"],
["bay","Bayern Munich","BAY","#d8112c","#1764b0","#fff","biais"],["bvb","Dortmund","BVB","#fde100","#151515","#151515","chef"],
["lil","Lille","LIL","#e01e2b","#1d2a55","#fff","bords"],["len","Lens","RCL","#f4c51c","#d31f2b","#b3121d","chef"],
["nap","Naples","NAP","#2f9fe0","#2f9fe0","#fff","uni"],["rom","AS Roma","ROM","#8e1b2f","#f0a81c","#fff","chef"],
["sev","Séville","SEV","#fff","#d4142a","#d4142a","chef"],["lev","Leverkusen","LEV","#e02020","#151515","#fff","biais"],
["ren","Rennes","SRFC","#e0202a","#151515","#fff","chef"],["nan","Nantes","FCN","#fcd405","#0f8a43","#0b5c2d","chef"],
["ste","Saint-Étienne","ASSE","#0e8f4a","#0e8f4a","#fff","uni"],["nic","Nice","NICE","#d0121f","#151515","#fff","raies"],
["bor","Bordeaux","BOR","#14224f","#fff","#fff","bords"],["str","Strasbourg","RCSA","#1c86d6","#fff","#fff","chef"],
["mon","Montpellier","MTP","#1c2f63","#f07d1a","#fff","moitie"],
["fra","Français","français"],["esp","Espagnol","espagnols"],["por","Portugais","portugais"],["bre","Brésilien","brésiliens"],["ita","Italien","italiens"],["arg","Argentin","argentins"],["ned","Néerlandais","néerlandais"],["ang","Anglais","anglais"],["all","Allemand","allemands"]];
// À partir de 31 : les nationalités du chemin « 2 clubs, 1 pays ». Trios retenus : jamais une nationalité avec un club du même pays.
const PAYS=31,TRIOS_PAYS="0.1.36 0.4.36 0.5.34 0.5.35 0.5.36 0.6.34 0.6.35 0.7.32 0.7.36 0.8.32 0.8.35 0.9.34 0.10.32 0.10.34 0.11.37 0.12.32 0.12.34 0.12.36 0.12.37 0.13.34 0.13.36 0.14.33 0.14.34 0.15.34 0.15.36 0.16.32 0.16.33 0.21.33 0.21.34 0.21.36 0.21.37 1.4.34 1.4.36 1.5.34 1.5.37 1.6.33 1.6.34 1.7.36 1.8.35 1.8.36 1.8.37 1.9.32 1.9.35 1.9.37 1.10.33 1.11.32 1.11.35 1.11.37 1.12.32 1.13.32 1.13.33 1.14.33 1.14.36 1.15.33 1.15.34 1.15.36 1.16.34 1.21.32 1.21.34 1.21.36 1.21.37 4.5.33 4.5.34 4.5.36 4.6.36 4.7.31 4.7.33 4.7.34 4.7.36 4.7.37 4.8.31 4.8.33 4.8.34 4.9.31 4.9.33 4.9.35 4.9.36 4.9.37 4.9.39 4.10.31 4.10.34 4.10.39 4.11.31 4.11.34 4.12.37 4.13.31 4.13.33 4.13.34 4.13.36 4.13.39 4.14.31 4.14.34 4.14.36 4.14.37 4.14.38 4.15.33 4.15.34 4.15.36 4.15.37 4.16.34 4.16.37 4.21.34 4.21.36 4.21.39 5.6.31 5.6.33 5.6.34 5.6.35 5.6.36 5.6.37 5.7.31 5.7.37 5.8.33 5.8.34 5.8.36 5.8.39 5.9.31 5.9.33 5.9.34 5.9.37 5.10.31 5.10.34 5.10.37 5.11.34 5.11.36 5.11.37 5.12.31 5.12.34 5.12.37 5.13.31 5.13.33 5.13.34 5.13.36 5.13.37 5.14.31 5.14.33 5.14.34 5.14.36 5.14.37 5.15.31 5.15.33 5.15.34 5.15.37 5.16.33 5.16.34 5.16.37 5.21.31 6.7.34 6.7.37 6.8.36 6.8.37 6.9.33 6.9.34 6.9.37 6.10.34 6.11.31 6.11.33 6.11.36 6.12.31 6.12.36 6.13.33 6.13.34 6.13.36 6.14.33 6.14.36 6.15.31 6.15.33 6.15.34 6.15.36 6.16.31 6.21.36 7.8.36 7.9.32 7.9.34 7.9.36 7.10.31 7.10.37 7.12.31 7.12.32 7.13.31 7.13.33 7.13.36 7.13.37 7.14.33 7.14.37 7.15.31 7.15.34 7.15.36 7.16.37 7.21.36 8.9.31 8.9.36 8.9.37 8.10.31 8.10.32 8.10.34 8.11.31 8.11.32 8.11.35 8.11.39 8.12.32 8.12.34 8.13.31 8.13.33 8.13.34 8.13.36 8.14.31 8.14.32 8.14.34 8.14.37 8.15.31 8.15.33 8.15.34 8.16.33 8.21.32 8.21.34 9.10.31 9.10.32 9.10.34 9.10.35 9.10.39 9.11.31 9.11.32 9.11.33 9.11.35 9.11.37 9.12.31 9.12.35 9.12.39 9.13.31 9.13.32 9.13.33 9.13.36 9.14.31 9.14.32 9.14.33 9.14.34 9.14.36 9.14.37 9.15.33 9.15.34 9.15.36 9.16.37 9.21.32 9.21.39 10.11.31 10.12.31 10.13.31 10.13.34 10.14.31 10.14.39 10.15.31 10.15.33 10.15.37 10.15.39 10.21.34 11.12.39 11.13.31 11.13.34 11.13.39 11.14.32 11.14.39 11.15.34 11.16.31 11.16.32 11.16.34 11.16.37 11.21.33 11.21.34 11.21.37 12.13.31 12.13.32 12.13.36 12.13.37 12.14.34 12.14.37 12.14.39 12.15.34 12.15.37 12.16.31 12.16.33 12.21.32 12.21.36 13.14.31 13.14.32 13.14.33 13.14.34 13.14.36 13.14.37 13.15.31 13.15.33 13.15.34 13.15.37 13.16.31 13.16.33 13.16.34 13.16.37 13.21.31 13.21.32 13.21.34 13.21.36 13.21.39 14.15.31 14.15.34 14.15.36 14.15.37 14.16.32 14.16.34 14.16.37 14.21.31 14.21.32 14.21.34 14.21.37 14.21.38 15.16.31 15.16.33 15.16.34 15.21.31 15.21.34 15.21.36 16.21.32 16.21.33 16.21.34 0.1.35 0.4.39 0.5.39 0.7.35 0.8.39 0.9.35 0.9.39 0.10.35 0.10.39 0.11.35 0.11.39 0.12.35 0.12.39 0.13.39 0.14.39 0.15.39 1.4.38 1.5.35 1.6.35 1.7.35 1.10.35 1.12.35 1.14.38 1.15.38 1.16.38 1.21.38 4.5.39 4.8.39 4.11.39 4.12.39 4.14.39 4.15.38 4.15.39 4.16.38 4.21.38 5.7.35 5.8.35 5.9.35 5.9.39 5.10.35 5.10.39 5.11.35 5.11.39 5.12.35 5.12.39 5.13.39 5.14.39 5.15.39 6.7.35 6.8.35 6.9.35 6.10.35 6.11.35 6.12.35 7.8.35 7.9.35 7.10.35 7.11.35 7.12.35 8.9.35 8.9.39 8.10.35 8.10.39 8.12.35 8.12.39 8.13.39 8.14.39 8.15.39 9.11.39 9.13.39 9.14.39 9.15.39 10.11.35 10.11.39 10.12.39 10.13.39 11.12.35 11.15.39 12.13.39 12.15.39 13.14.39 13.15.39 14.15.38 14.15.39 14.16.38 14.21.39 15.16.38 15.21.38 16.21.38";
// Les clubs français ; les 7 derniers ne sont proposés que dans le chemin 100 % France.
const FRANCE=[0,1,2,3,18,19,24,25,26,27,28,29,30],EUROPE=24;
// Nom/autre nom accepté:clubs
const RAW=`Zlatan Ibrahimović/zlatan/ibra:juv int fcb mil psg mun
David Beckham:mun rma mil psg ang
Ronaldinho:psg fcb mil bre
Nicolas Anelka:psg ars rma liv mci che juv fra
Thiago Silva:mil psg che bre
David Luiz:che psg ars bre
Ángel Di María:rma mun psg juv arg
Lionel Messi/leo messi:fcb psg arg
Neymar/neymar jr:fcb psg bre
Kylian Mbappé:asm psg rma fra
Sergio Ramos:rma psg sev esp
Gianluigi Buffon/gigi buffon:juv psg ita
Maxwell:int fcb psg bre
Thiago Motta:fcb atm int psg bre ita
Claude Makélélé:om rma che psg nan fra
Adrien Rabiot:psg juv om mil fra
Blaise Matuidi:psg juv ste fra
Moise Kean:juv psg ita
Mauro Icardi:int psg arg
Edinson Cavani:psg mun nap
Zoumana Camara:om psg len int ste fra
Lorik Cana:psg om nan
Modeste M'Bami:psg om
Fabrice Fiorèse:psg om ol fra
Frédéric Déhu:fcb psg om len fra
Gabriel Heinze:psg mun rma om rom arg
Peter Luccin:om psg atm bor fra
Stéphane Dalmat:om psg int tot len ren bor fra
Édouard Cissé:psg om asm ren fra
Jérôme Leroy:psg om len ren fra
Mikel Arteta:psg ars esp
George Weah:asm psg mil che mci om
David Ginola:psg tot fra
Youri Djorkaeff:asm psg int str fra
Leonardo:psg mil bre
Marco Simone:mil psg asm nic ita
Christian Wörns:psg bvb lev all
Florian Maurice:ol psg om fra
Ibrahim Ba:mil om bor fra
Jocelyn Angloma:psg om int lil ren fra
Alain Roche:om psg bor fra
Daniel Bravo:asm psg ol om nic fra
Xavier Gravelaine:psg om asm nan str mon fra
Vikash Dhorasoo:ol mil psg bor fra
Ludovic Giuly:ol asm fcb psg rom fra
Jérôme Rothen:asm psg fra
Sylvain Distin:psg mci fra
Ali Benarbia:asm psg mci bor
Juan Pablo Sorín:juv fcb psg arg
Mateja Kežman:che atm psg
Péguy Luyindula:ol om psg str fra
Mamadou Sakho:psg liv mon fra
Jérémy Ménez:asm psg mil rom bor fra
Lassana Diarra:che ars rma om psg fra
Hatem Ben Arfa:ol om psg lil ren nic bor fra
Christopher Nkunku:psg che mil fra
Kingsley Coman:psg juv bay fra
Jesé/jese rodriguez:rma psg esp
Layvin Kurzawa:asm psg fra
Serge Aurier:psg tot len
Lucas Moura/lucas:psg tot bre
Dani Alves/daniel alves:fcb juv psg sev bre
Keylor Navas:rma psg
Ander Herrera:mun psg esp
Abdou Diallo:asm bvb psg
Thilo Kehrer:psg asm all
Leandro Paredes:psg juv rom arg
Pablo Sarabia:rma psg sev esp
Alessandro Florenzi:psg mil rom ita
Achraf Hakimi:rma bvb int psg
Georginio Wijnaldum:liv psg rom ned
Gianluigi Donnarumma:mil psg mci ita
Renato Sanches/renato:bay psg lil rom por
Milan Škriniar:int psg
Marco Asensio:rma psg esp
Lucas Hernández:atm bay psg fra
Ousmane Dembélé:bvb fcb psg ren fra
Randal Kolo Muani:psg juv tot nan fra
Bradley Barcola:ol psg liv fra
Xavi Simons:psg tot ned
Timothy Weah:psg juv om lil
Alphonse Areola:psg rma len fra
Lucas Digne:psg fcb lil rom fra
Jean-Kévin Augustin:psg asm nan fra
Javier Saviola:fcb asm rma sev arg
Hugo Ekitike:psg liv fra
Eric Maxim Choupo-Moting/choupo:psg bay
Mattéo Guendouzi:ars om fra
Alex:che psg mil bre
Mohamed Sissoko/momo sissoko:liv juv psg
Kevin Gameiro:psg atm sev str fra
Bruno N'Gotty:ol psg mil om fra
Laurent Blanc:fcb om int mun nap ste mon fra
Éric Abidal:asm ol fcb lil fra
Samuel Umtiti:ol fcb lil fra
Karim Benzema:ol rma fra
Alexandre Lacazette:ol ars fra
Hugo Lloris:ol tot nic fra
Tanguy Ndombélé:ol tot nap nic fra
Miralem Pjanić:ol juv fcb rom
Mahamadou Diarra:ol rma asm
Michael Essien:ol che rma mil
Florent Malouda:ol che fra
Sonny Anderson:om asm fcb ol bre
Grégory Coupet:ol atm psg ste fra
Edmílson:ol fcb bre
Tiago Mendes/tiago:che ol juv atm por
Bafétimbi Gomis:ol om ste fra
Aly Cissokho:ol liv fra
Dejan Lovren:ol liv
Memphis Depay/memphis:mun ol fcb atm ned
Mariano Díaz/mariano:rma ol sev
Ferland Mendy:ol rma fra
Corentin Tolisso:ol bay fra
Rafael da Silva/rafael:mun ol bre
Jérôme Boateng:mci bay ol all
Lucas Paquetá:mil ol bre
Xherdan Shaqiri:bay int liv ol
Emerson Palmieri/emerson:che ol om rom ita
Ainsley Maitland-Niles:ars ol rom ang
Nemanja Matić:che mun ol rom ren
Jordan Veretout:om ol rom nan ste fra
Kim Källström:ol ars ren
Steed Malbranque:ol tot ste fra
Jérémie Bréchet:ol int bor fra
Jérémy Toulalan:ol asm nan bor
Mathieu Bodmer:ol psg lil ste nic fra
Loïc Rémy:ol om che lil len nic fra
Moussa Dembélé:ol atm fra
Islam Slimani:asm ol
Malo Gusto:ol che fra
Rayan Cherki:ol mci fra
Jeff Reine-Adélaïde:ars ol len nic fra
Yoann Gourcuff:mil ol ren bor fra
Jérémy Morel:om ol ren
Mathieu Valbuena:om ol fra
Clinton N'Jie:ol tot om
Duje Ćaleta-Car:om ol
Frank Lebœuf/leboeuf/frank leboeuf:che om str fra
Marcel Desailly:om mil che nan fra
Didier Deschamps:om juv che nan bor fra
Éric Cantona:om mun bor mon fra
Chris Waddle:tot om ang
Jean-Pierre Papin/jpp:om mil bay bor fra
Alen Bokšić:om juv
Fabien Barthez:om asm mun nan fra
Christophe Dugarry:mil fcb om bor fra
William Gallas:om che ars tot fra
Robert Pirès:om ars fra
Didier Drogba:om che
Franck Ribéry:om bay fra
Samir Nasri:om ars mci sev fra
Mathieu Flamini:om ars mil fra
Djibril Cissé:liv om fra
Boudewijn Zenden:fcb che liv om ned
Taye Taiwo:om mil
César Azpilicueta:om che atm sev esp
Joey Barton:mci om ang
Michy Batshuayi:om che bvb
Benjamin Mendy:om asm mci fra
Luiz Gustavo:bay om bre
Patrice Évra:asm mun juv om nic fra
Adil Rami:mil om lil sev fra
Mario Balotelli:int mci mil liv om nic ita
Arkadiusz Milik:om juv nap lev
William Saliba:om ars ste nic fra
Alexis Sánchez/alexis:fcb ars mun int om sev
Nuno Tavares:ars om por
Eric Bailly:mun om
Pierre-Emerick Aubameyang/auba:asm bvb ars fcb che om lil mil ste
Renan Lodi:atm om bre
Pierre-Emile Højbjerg/hojbjerg:bay tot om
Mason Greenwood:mun om ang
Benjamin Pavard:bay int om lil fra
Emerson Royal/emerson:fcb tot mil bre
Sead Kolašinac:ars om
Javier Manquillo:atm liv om esp
Luis Henrique:om int bre
Angel Gomes:mun om lil ang
Geoffrey Kondogbia:asm int atm om len sev fra
Fernando Morientes:rma asm liv om esp
Thierry Henry:asm juv ars fcb fra
David Trezeguet:asm juv fra
Emmanuel Petit/manu petit:asm ars fcb che fra
Lilian Thuram:asm juv fcb fra
John Arne Riise:asm liv rom
Rafael Márquez/rafa marquez:asm fcb
Maicon:asm int mci rom bre
Emmanuel Adebayor:asm ars mci rma tot
Jürgen Klinsmann:int asm tot bay all
Oliver Bierhoff:mil asm all
Radamel Falcao:atm asm mun che
James Rodríguez/james:asm rma bay
Ricardo Carvalho:che rma asm por
Dimitar Berbatov:tot mun asm lev
Anthony Martial:ol asm mun sev fra
Yannick Carrasco:asm atm
Bernardo Silva:asm mci rma por
Fabinho:rma asm liv bre
Thomas Lemar:asm atm fra
Tiémoué Bakayoko:asm che mil nap ren fra
Stephan El Shaarawy:mil asm rom ita
Cesc Fàbregas/cesc:ars fcb che asm esp
Aurélien Tchouaméni:asm rma bor fra
Takumi Minamino:liv asm
Stevan Jovetić:mci int asm sev
Alexander Nübel:bay asm all
Folarin Balogun:ars asm
Denis Zakaria:juv che asm
Paul Pogba:mun juv asm fra
Ansu Fati:fcb asm esp
Eric Dier:tot bay asm ang
Benoît Badiashile:asm che nap fra
Axel Disasi:asm che fra
Gelson Martins:atm asm por
Keita Baldé:asm int
Pietro Pellegri:asm mil ita
Christian Vieri:juv atm int mil asm ita
Flavio Roma:asm mil ita
Marco Di Vaio:juv asm ita
Victor Ikpeba:asm bvb
Enzo Scifo:int asm bor
Philippe Christanval:asm fcb om fra
Yaya Touré:asm fcb mci
Sébastien Squillaci:asm ol ars sev fra
Gaël Givet:asm om fra
Camel Meriem:om asm nic bor fra
Nenê:asm psg bre
Park Chu-young/park:asm ars
Eiður Guðjohnsen/eidur gudjohnsen/gudjohnsen:che fcb asm tot
Cristiano Ronaldo/cristiano/cr7:mun rma juv por
Ronaldo/ronaldo nazario/r9:fcb int rma mil bre
Zinédine Zidane/zizou:juv rma bor fra
Luís Figo:fcb rma int por
Luis Enrique:rma fcb esp
Michael Laudrup:juv fcb rma
Gheorghe Hagi:rma fcb
Samuel Eto'o:rma fcb int che
Rivaldo:fcb mil bre
Roberto Carlos:int rma bre
Clarence Seedorf:rma int mil ned
Fabio Cannavaro:int juv rma nap ita
Emerson/emerson ferreira:juv rma mil rom lev bre
Patrick Vieira:mil ars juv int mci fra
Michael Owen:liv rma mun ang
Jonathan Woodgate:rma tot ang
Arjen Robben:che rma bay ned
Ruud van Nistelrooy:mun rma ned
Wesley Sneijder:rma int nic ned
Rafael van der Vaart:rma tot ned
Klaas-Jan Huntelaar:rma mil ned
Kaká:mil rma bre
Xabi Alonso:liv rma bay esp
Álvaro Arbeloa:rma liv esp
Arda Turan:atm fcb
David Villa:fcb atm esp
Luis Suárez:liv fcb atm
Antoine Griezmann:atm fcb fra
Javier Mascherano:liv fcb arg
Deco:fcb che por
Mark van Bommel:fcb bay mil ned
Alexander Hleb:ars fcb
Marc Overmars:ars fcb ned
Giovanni van Bronckhorst:ars fcb ned
Gianluca Zambrotta:juv fcb mil ita
Martín Cáceres:fcb juv sev
Alex Song:ars fcb
Thomas Vermaelen:ars fcb rom
Philippe Coutinho:int liv fcb bay bre
Bojan Krkić/bojan:fcb mil rom esp
Paco Alcácer:fcb bvb esp
Kevin-Prince Boateng:tot bvb mil fcb
Arturo Vidal:juv bay fcb int lev
Arthur Melo/arthur:fcb juv liv bre
Robert Lewandowski/lewa:bvb bay fcb
Franck Kessié:mil fcb
Andreas Christensen:che fcb
Marcos Alonso:rma che fcb esp
Ferran Torres:mci fcb psg esp
Eric García:mci fcb esp
Gerard Piqué:mun fcb esp
İlkay Gündoğan/ilkay gundogan/gundogan:bvb mci fcb all
João Cancelo:int juv mci bay fcb por
João Félix:atm che fcb mil por
Marcus Rashford:mun fcb ang
Wojciech Szczęsny:ars juv fcb rom
Sergio Agüero/kun aguero:atm mci fcb arg
Víctor Valdés:fcb mun esp
Claudio Bravo:fcb mci
Pedro/pedro rodriguez:fcb che rom esp
Nolito:fcb mci sev esp
Giovani dos Santos:fcb tot
Thiago Alcântara/thiago:fcb bay liv esp
Marc Cucurella:fcb che rma esp
Gerard Deulofeu:fcb mil sev esp
Sergiño Dest:fcb mil
Clément Lenglet:fcb tot atm sev fra
Patrick Kluivert:mil fcb lil ned
Michael Reiziger:mil fcb ned
Winston Bogarde:mil fcb che ned
Edgar Davids:mil juv fcb int tot ned
Henrik Larsson:fcb mun
Júlio Baptista:rma ars rom sev bre
Ricardo Quaresma:fcb int che por
Demetrio Albertini:mil atm fcb ita
Maxi López:fcb mil arg
Mark Hughes:mun fcb bay che
Gary Lineker:fcb tot ang
Steve Archibald:tot fcb
Bernd Schuster:fcb rma atm lev all
Dani García Lara/dani:rma fcb esp
Albert Celades:fcb rma bor esp
Simão Sabrosa/simao:fcb atm por
Luis García:fcb atm liv esp
Pepe Reina:fcb liv bay mil nap esp
Sergi Barjuán/sergi:fcb atm esp
Santiago Solari:atm rma int arg
Juanfran:rma atm esp
Thibaut Courtois:atm che rma
Diego Costa:atm che esp bre
Filipe Luís:atm che bre
Álvaro Morata:rma juv che atm mil esp
Mario Mandžukić:bay atm juv mil
Fernando Torres:atm liv che mil esp
Theo Hernández:rma mil fra
Marcos Llorente:rma atm esp
Kieran Trippier:tot atm mci ang
Saúl Ñíguez/saul:atm che sev esp
Matheus Cunha:atm mun bre
Rodri/rodrigo hernandez:atm mci fcb esp
Julián Álvarez:mci atm arg
Conor Gallagher:che atm tot ang
Gabriel Paulista:ars atm bre
Šime Vrsaljko:atm int
Alessio Cerci:mil atm rom ita
Toby Alderweireld:atm tot
Sokratis Papastathopoulos/sokratis:mil bvb ars
Maniche:che int atm por
Costinha:asm atm por
Diego Ribas/diego:juv atm bre
Diego Forlán:mun atm int
Maxi Rodríguez:atm liv arg
José Antonio Reyes/jose reyes:ars rma atm sev esp
Jimmy Floyd Hasselbaink:atm che ned
Paulo Futre:atm om mil por
Hugo Sánchez:atm rma
Luka Modrić:tot rma mil
Gareth Bale:tot rma
Mateo Kovačić:int rma che mci
Toni Kroos:bay rma lev all
Casemiro:rma mun bre
Raphaël Varane:rma mun len fra
Danilo:rma mci juv bre
Gonzalo Higuaín:rma juv mil che nap arg
Eden Hazard:che rma lil
David Alaba:bay rma
Antonio Rüdiger:che rma rom all
Luka Jović:rma mil
Brahim Díaz/brahim:mci rma mil esp
Sergio Reguilón:rma tot atm mun sev esp
Martin Ødegaard/martin odegaard/odegaard:rma ars
Dani Ceballos:rma ars esp
Jude Bellingham:bvb rma ang
Trent Alexander-Arnold/trent/arnold:liv rma ang
Dean Huijsen:juv rma rom esp
Juan Cuadrado:che juv int
Nuri Şahin:bvb rma liv
Javier Hernández/chicharito:mun rma sev lev
Fábio Coentrão:rma asm por
Sami Khedira:rma juv all
Mesut Özil:rma ars all
Esteban Cambiasso:rma int arg
Walter Samuel:rma int rom arg
Steve McManaman:liv rma mci ang
Flávio Conceição:bvb rma bre
Davor Šuker:rma ars sev
Christian Panucci:mil rma int che asm rom ita
Fernando Redondo:rma mil arg
Robinho:rma mci mil bre
Antonio Cassano:rma mil int rom ita
Christoph Metzelder:bvb rma all
Jerzy Dudek:liv rma
Hamit Altıntop/hamit altintop/altintop:bay rma
Robin van Persie/rvp:ars mun ned
Danny Welbeck:mun ars che ang
Henrikh Mkhitaryan:bvb mun ars int rom
Mikaël Silvestre:int mun ars ren fra
Carlos Tevez:mun mci juv arg
Owen Hargreaves:bay mun mci ang
Peter Schmeichel:mun mci
Andy Cole:ars mun mci ang
Kolo Touré:ars mci liv
Gaël Clichy:ars mci fra
Bacary Sagna:ars mci fra
Gabriel Jesus:mci ars fcb bre
Oleksandr Zinchenko:mci ars
Raheem Sterling:liv mci che ars ang
James Milner:mci liv ang
Daniel Sturridge:mci che liv ang
Craig Bellamy:liv mci
Frank Lampard:che mci ang
Shaun Wright-Phillips:mci che ang
Wayne Bridge:che mci ang
Scott Sinclair:che mci ang
Cole Palmer:mci che ang
Kevin De Bruyne/kdb:che mci nap
Edin Džeko:mci int rom
Kyle Walker:tot mci mil ang
Leroy Sané:mci bay all
Erling Haaland:bvb mci
Manuel Akanji:bvb mci int
Tijjani Reijnders:mil mci ned
Aleksandar Kolarov:mci int rom
Stefan Savić:mci atm
Roque Santa Cruz:bay mci
Martín Demichelis:bay mci atm arg
Dietmar Hamann:bay liv mci all
Robbie Fowler:liv mci ang
David James:liv mci ang
Robbie Keane:int liv tot
Michael Carrick:tot mun ang
Teddy Sheringham:tot mun ang
Paul Ince:mun int liv ang
Louis Saha:mun tot fra
Juan Sebastián Verón:mun che int arg
Juan Mata:che mun esp
Romelu Lukaku:che mun int nap rom
Mason Mount:che mun ang
Matteo Darmian:mun int mil ita
Ashley Young:mun int ang
Bastian Schweinsteiger/schweini:bay mun all
Shinji Kagawa:bvb mun
Jadon Sancho:bvb mun che ang
Matthijs de Ligt:juv bay mun ned
Noussair Mazraoui:bay mun
Marcel Sabitzer:bay mun bvb
Christian Eriksen:tot int mun
Mark Bosnich:mun che
Jaap Stam:mun mil ned
Manuel Ugarte:psg mun
Diogo Dalot:mun mil por
Ashley Cole:ars che rom ang
Olivier Giroud:ars che mil lil mon fra
Petr Čech:che ars ren
Willian:che ars bre
Jorginho:che ars nap ita
Kai Havertz:che ars lev all
Yossi Benayoun:liv che ars
Kepa Arrizabalaga/kepa:che rma ars esp
Noni Madueke:che ars ang
Aaron Ramsey:ars juv nic
Lukas Podolski:bay ars int all
Serge Gnabry:ars bay all
Dennis Bergkamp:int ars ned
Nwankwo Kanu:int ars
Jens Lehmann:mil bvb ars all
Sol Campbell:tot ars ang
David Bentley:ars tot ang
Alex Oxlade-Chamberlain/chamberlain/oxlade:ars liv ang
Lucas Torreira:ars atm
Héctor Bellerín:ars fcb esp
Mikel Merino:bvb ars esp
Tomáš Rosický:bvb ars
Stephan Lichtsteiner:juv ars lil
Thomas Partey:atm ars
Nicklas Bendtner:ars juv
Joe Cole:che liv lil ang
Raul Meireles:liv che por
Victor Moses:che liv int
Hernán Crespo:int mil che arg
Andriy Shevchenko:mil che
Michael Ballack:bay che lev all
Claudio Pizarro:bay che
Carlo Cudicini:che tot mil ita
Glen Johnson:che liv ang
Scott Parker:che tot ang
Dominic Solanke:che liv tot ang
Mohamed Salah/mo salah:che liv rom
Christian Pulisic:bvb che mil
Fikayo Tomori:che mil ang
Ruben Loftus-Cheek:che mil ang
Timo Werner:che tot all
Nathan Aké:che mci ned
Oriol Romeu:fcb che esp
Marco van Ginkel:che mil ned
Alberto Aquilani:liv juv mil rom ita
Nicolas Jackson:che bay
Gianluca Vialli:juv che ita
Ruud Gullit:mil che ned
Pierluigi Casiraghi:juv che ita
Gustavo Poyet/gus poyet:che tot
Peter Crouch:tot liv ang
Jamie Redknapp:liv tot ang
Christian Ziege:bay mil liv tot all
Jermaine Pennant:ars liv ang
Emre Can:bay liv juv bvb lev all
Sadio Mané:liv bay
Ryan Gravenberch:bay liv ned
Luis Díaz:liv bay
Federico Chiesa:juv liv ita
Karl-Heinz Riedle:bvb liv all
Markus Babbel:bay liv all
Ian Rush:liv juv
Jari Litmanen:fcb liv
Milan Baroš:liv ol
Suso:liv mil sev esp
Fabio Borini:che liv mil rom ita
Harry Kane:tot bay ang
Ivan Perišić:bvb bay int tot
Fernando Llorente:juv tot nap sev esp
Dejan Kulusevski:juv tot
Rodrigo Bentancur:juv tot
João Palhinha:bay tot por
Mathys Tel:bay tot ren fra
Vedran Ćorluka:mci tot lev
Brad Friedel:liv tot
Roberto Soldado:rma tot esp
Paulinho:tot fcb bre
Radu Drăgușin:juv tot
Mats Hummels:bay bvb rom all
Mario Götze:bvb bay all
Niklas Süle:bay bvb all
Lothar Matthäus:bay int all
Andreas Brehme:bay int all
Karl-Heinz Rummenigge:bay int all
Andreas Möller:bvb juv all
Jürgen Kohler:bay juv bvb all
Stefan Reuter:bay juv bvb all
Matthias Sammer:int bvb all
Paulo Sousa:juv bvb int por
Thomas Helmer:bay bvb all
Bixente Lizarazu:bay om bor fra
Luca Toni:bay juv rom ita
Lúcio:bay int juv lev bre
Massimo Oddo:mil bay nap ita
Daniel Van Buyten:om mci bay
Zé Roberto:rma bay lev bre
Willy Sagnol:asm bay ste fra
Sebastian Rode:bay bvb all
Medhi Benatia:bay juv rom om
Douglas Costa:bay juv bre
Tanguy Nianzou:psg bay sev lil fra
Raphaël Guerreiro:bvb bay por
Yann Sommer:bay int
Thomas Häßler/thomas hassler/hassler:juv bvb rom all
Ciro Immobile:juv bvb sev ita
Márcio Amoroso:bvb mil bre
André Schürrle:che bvb lev all
Axel Witsel:bvb atm nic
Thomas Meunier:psg bvb lil
Ian Maatsen:che bvb ned
Carney Chukwuemeka:che bvb
Jan Koller:bvb asm
Roberto Baggio:juv mil int ita
Andrea Pirlo:int mil juv ita
Filippo Inzaghi/pippo inzaghi:juv mil ita
Leonardo Bonucci:int juv mil ita
Angelo Peruzzi:juv int rom ita
Christian Abbiati:mil juv atm ita
Alessandro Matri:mil juv ita
Marco Borriello:mil juv rom ita
Marco Storari:mil juv nap ita
Giampaolo Pazzini:int mil ita
Sulley Muntari:int mil
Giuseppe Favalli:int mil ita
Francesco Coco:mil fcb int ita
Thomas Helveg:mil int
Cristian Brocchi:int mil ita
Mattia De Sciglio:mil juv ol ita
Kwadwo Asamoah:juv int
Manuel Locatelli:mil juv ita
Hakan Çalhanoğlu:mil int lev
Francesco Acerbi:mil int ita
Antonio Candreva:juv int ita
Divock Origi:liv mil lil
Antonio Nocerino:juv mil ita
José Sosa:bay atm mil nap arg
Sylvinho/silvinho:ars fcb mci bre
Vampeta:psg int bre
Taribo West:int mil
Mohamed Kallon:int asm
Mancini/amantino mancini:int mil rom bre
Yuto Nagatomo:int om
Nemanja Vidić:mun int
Felipe Melo:juv int bre
Alex Telles:int mun sev bre
Miranda:atm int bre
Éver Banega:int atm sev arg
Rafinha/rafinha alcantara:fcb int psg bre
Diego Godín:atm int
André Onana:int mun
Niclas Füllkrug:bvb mil all
Tammy Abraham:che mil rom ang
Ismaël Bennacer:ars mil om
Idrissa Gueye/gana gueye:lil psg
Yohan Cabaye:lil psg ste fra
Mathieu Debuchy:lil ars ste bor fra
Gervinho:lil ars rom
Salomon Kalou:che lil
Jean II Makoun/makoun:lil ol ren
Kader Keïta/abdul kader keita:lil ol
Christophe Landrin:lil psg ste fra
Stathis Tavlaridis:ars lil ste
Dimitri Payet:lil om nan ste fra
Gabriel Magalhães/gabriel:lil ars bre
Nicolas Pépé:lil ars nic
Victor Osimhen:lil nap
Rafael Leão:lil mil por
Mike Maignan:lil mil psg fra
Thiago Mendes:lil ol
Boubakary Soumaré:lil sev fra
Tiago Djaló:lil juv mil por
Jonathan Ikoné:psg lil mon fra
Leny Yoro:lil mun fra
Jonathan David:lil juv atm
Rémy Cabella:om lil nan ste mon fra
Jérémy Pied:ol lil nic
Nabil Bentaleb:tot lil
André Gomes:fcb lil por
Adam Ounas:nap lil nic bor
Reinildo Mandava/reinildo:lil atm
Sébastien Corchia:lil sev nan fra
Djibril Sidibé:lil asm
Soualiho Meïté:lil asm mil bor fra
David Rozehnal:psg lil
Pierre-Alain Frau:ol len psg lil fra
Benoît Cheyrou:lil om fra
Bruno Cheyrou:lil liv om ren nan bor fra
Pascal Cygan:lil ars fra
Éric Carrière:ol len nan
Mickaël Landreau:psg lil nan fra
Antoine Sibierski:lil len mci nan fra
Edon Zhegrova:lil juv
Mitchel Bakker:psg lev lil ned
Timothée Kolodziejczak:len ol sev ste nic
Jean-Alain Boumsong:juv ol fra
Seydou Keita:om len sev fcb rom
Kanga Akalé:len om
Alou Diarra:len ol om liv bay ren bor fra
El Hadji Diouf:len liv ren
Rigobert Song:len liv
Valérien Ismaël:len bay str fra
Tony Vairelles:len ol ren bor
Vladimír Šmicer:len liv bor
Jocelyn Blanchard:juv len fra
Charles-Édouard Coridon:len psg
Adel Taarabt:len tot mil
Jonathan Clauss:len om nic fra
Facundo Medina:len om lev arg
Elye Wahi:len om nic mon
Kevin Danso:len tot
Abdukodir Khusanov:len mci
Brice Samba:om len ren fra
Arnaud Kalimuendo:psg len ren fra
Neil El Aynaoui:len rom
Florian Thauvin:om len lil fra
Malang Sarr:che asm len nic
Ruben Aguilar:asm len ste mon
Andy Diouf:len int ren fra
Nampalys Mendy:asm len nic
Gaël Kakuta:che len sev
Corentin Jean:asm len
Thorgan Hazard:len bvb che
Vitorino Hilton/hilton:len om mon bre
Milan Biševac:len psg ol
Bonaventure Kalou:psg len
Nadir Belhadj:ol len
Radek Bejbl:atm len
Pascal Nouma:psg lil len om str fra
Marc-Vivien Foé:len ol mci
Pierre Laigle:len ol mon
Philippe Vercruysse:len om bor fra
Titi Camara:len om liv ste
Olivier Dacourt:len rom int str fra
Benoît Assou-Ekotto/assou ekotto:len tot ste
Loïc Badé:len sev lev ren
Ezequiel Lavezzi:nap psg arg
Kalidou Koulibaly:nap che
Raúl Albiol:rma nap esp
José Callejón:rma nap esp
Fabián Ruiz/fabian:nap psg esp
Kim Min-jae/kim:nap bay
Khvicha Kvaratskhelia/kvara/kvaradona:nap psg
Walter Gargano:nap int
Diego Maradona:fcb nap sev arg
Ciro Ferrara:nap juv ita
Gianfranco Zola:nap che ita
Daniel Fonseca:nap rom juv
André Cruz:nap mil bre
Goran Pandev:int nap
Fabio Quagliarella:nap juv ita
Emanuele Giaccherini:juv nap ita
Marko Rog:nap sev
Matteo Politano:int nap rom ita
Juan Jesus:int rom nap bre
Mário Rui:rom nap por
Kostas Manolas:rom nap
David Ospina:ars nap nic
Piotr Zieliński:nap int
André-Frank Zambo Anguissa/anguissa/zambo:om nap
Giacomo Raspadori:nap atm ita
Scott McTominay:mun nap
Billy Gilmour:che nap
Leonardo Spinazzola:juv rom nap ita
Rasmus Højlund/hojlund:mun nap
Hugo Campagnaro:nap int arg
Morgan De Sanctis:juv sev nap rom asm ita
Henrique Buss/henrique:lev nap fcb bre
Vlad Chiricheș:tot nap
Nathaniel Chalobah:che nap ang
Marcelo Zalayeta:juv nap sev
Luca Cigarini:nap sev
Paolo Di Canio:juv nap mil ita
Benito Carbone:nap int ita
Roberto Ayala:nap mil arg
Nicola Amoruso:juv nap ita
Fabio Pecchia:nap juv ita
Matías Silvestre:int mil arg
Pablo Armero:nap mil
Alisson Becker/alisson:rom liv bre
Marquinhos:rom psg bre
Gabriel Batistuta/batigol:rom int arg
Cafu:rom mil bre
Philippe Mexès:rom mil fra
Cristian Chivu:rom int
Jonathan Zebina:rom juv fra
Marco Delvecchio:rom int ita
Diego Fuser:mil rom ita
Ruggiero Rizzitelli:rom bay ita
Rudi Völler:rom om lev all
Cicinho:rma rom bre
Doni:rom liv bre
Juan:lev rom bre
Mirko Vučinić:rom juv
Nicolás Burdisso:int rom arg
Adriano Leite/adriano:int rom bre
Pablo Osvaldo/dani osvaldo:rom juv int ita
Érik Lamela:rom tot sev arg
Simon Kjær/kjaer:rom lil sev mil
Fernando Gago:rma rom arg
Mattia Destro:rom mil int ita
Dodô:rom int bre
Kevin Strootman:rom om ned
Adem Ljajić:rom int
Radja Nainggolan:rom int
Michel Bastos:ol lil rom bre
Mapou Yanga-Mbiwa/yanga mbiwa:rom ol mon fra
Iago Falque:tot rom juv esp
Diego Perotti:sev rom arg
Federico Fazio:sev tot rom arg
Patrik Schick:rom lev
Maxime Gonalons:ol rom sev fra
Steven Nzonzi:sev rom ren fra
Javier Pastore:psg rom arg
Davide Santon:int rom ita
Bryan Cristante:mil rom ita
Pau López:rom om tot esp
Amadou Diawara:nap rom
Chris Smalling:mun rom ang
Davide Zappacosta:che rom ita
Nikola Kalinić:mil atm rom
Carles Pérez:fcb rom esp
Borja Mayoral:rma rom esp
Paulo Dybala:juv rom arg
Zeki Çelik:lil rom juv
Sardar Azmoun:lev rom
Houssem Aouar:ol rom fra
Angeliño:mci rom esp
Matías Soulé:juv rom arg
Mario Hermoso:atm rom lev esp
Alexis Saelemaekers:mil rom
Leon Bailey:lev rom
Kostas Tsimikas:liv rom
Donyell Malen:bvb rom ned
Shabani Nonda:asm rom ren
John Carew:rom ol
Abel Xavier:liv rom por
Paulo Sérgio:lev rom bay bre
Iván Zamorano:sev rma int
Luigi Di Biagio:rom int ita
Mido:rom tot om
Frédéric Kanouté:ol tot sev
Adriano Correia/adriano:sev fcb bre
Christian Poulsen:sev juv liv
Ivan Rakitić:sev fcb
Álvaro Negredo:sev mci rma esp
Jesús Navas:sev mci esp
Carlos Bacca:sev mil
Grzegorz Krychowiak:sev psg nan bor
Vitolo:sev atm esp
Aleix Vidal:sev fcb esp
Luciano Vietto:atm sev arg
Stéphane Mbia:om sev ren
Alberto Moreno:sev liv esp
Sergio Rico:sev psg esp
Wissam Ben Yedder:sev asm
André Silva:mil sev por
Jules Koundé:sev fcb bor fra
Lucas Ocampos:asm om sev mil arg
Fernando Reges/fernando:mci sev bre
Luuk de Jong:sev fcb ned
Isco:rma sev esp
Adnan Januzaj:mun bvb sev
Thomas Delaney:bvb sev
Karim Rekik:mci om sev ned
Bryan Gil:sev tot esp
Kelechi Iheanacho:mci sev
Albert Sambi Lokonga/sambi:ars sev
Diego Simeone:sev atm int arg
Robert Prosinečki:rma fcb sev
Enzo Maresca:juv sev ita
Gary Medel:sev int
Emir Spahić:lev sev mon
Khalid Boulahrouz:che sev ned
Ernesto Chevantón:asm sev
Didier Zokora:tot sev ste
Piotr Trochowski:bay sev all
Marko Marin:che sev all
Denis Suárez:mci fcb ars sev esp
Munir El Haddadi/munir:fcb sev esp
Rony Lopes:mci asm lil sev nic por
Joaquín Correa:sev int om arg
Sandro Ramírez/sandro:fcb sev esp
Óliver Torres:atm sev esp
Lucien Agoumé:int sev fra
José Mari:sev atm mil esp
Fernando Navarro:fcb sev esp
Son Heung-min/son:lev tot
Dani Carvajal:lev rma esp
Jonathan Tah:lev bay all
Julian Brandt:lev bvb
Kevin Volland:lev asm
Sven Bender:bvb lev
Bernd Leno:lev ars all
Benjamin Henrichs:lev asm
Gonzalo Castro:lev bvb
Ömer Toprak:lev bvb
Kevin Kampl:bvb lev
Robert Kovač:lev bay juv bvb
Niko Kovač:lev bay
Sami Hyypiä:liv lev
Hans-Jörg Butt/jorg butt:lev bay all
Andriy Voronin:lev liv
Tin Jedvaj:rom lev
Moussa Diaby:psg lev fra
Florian Wirtz:lev liv all
Jeremie Frimpong:lev liv ned
Timothy Fosu-Mensah:mun lev ned
Piero Hincapié:lev ars
Yacine Adli:psg mil bor fra
Callum Hudson-Odoi:che lev ang
Granit Xhaka:ars lev
Jonas Hofmann:bvb lev
Josip Stanišić:bay lev
Nordi Mukiele:psg lev mon fra
Martin Terrier:ol lev lil ren str
Aleix García:mci lev esp
Jarell Quansah:liv lev ang
Malik Tillman:bay lev
Eliesse Ben Seghir:asm lev
Claudio Echeverri:mci lev arg
Lucas Vázquez:rma lev esp
Roque Júnior:mil lev bre
Vratislav Greško:lev int
Landon Donovan:lev bay
Jamie Gittens/bynoe gittens:bvb che ang
Marc Bartra:fcb bvb esp
Rachid Ghezzal:ol asm
Thiago Almada:ol atm arg
Endrick:rma ol bre
Giovane Élber/elber:bay ol mil bre
Sylvain Wiltord:ars ol om ren nan bor fra
Fabio Grosso:int ol juv ita
Jérémy Berthod:ol asm
Rémi Garde:ol ars str fra
Dante:lil bay nic bre
Georges-Kévin Nkoudou/nkoudou:om tot asm nan
Giovani Lo Celso:psg tot arg
Matt Doherty:tot atm
Yves Bissouma:lil tot
Nacer Chadli:tot asm
Steffen Freund:bvb tot all
Gheorghe Popescu/gica popescu:tot fcb
Pep Guardiola/josep guardiola/josep guardiola sala:fcb rom esp
Carlo Ancelotti/carlo michelangelo ancelotti:mil rom ita
David de Gea/de gea:atm mun esp
Edwin van der Sar:mun juv ned
Jordan Henderson/jordan brian henderson:che liv ang
Diogo Jota/jota:atm liv por
Giorgio Chiellini/chiellini:juv rom ita
Paolo Rossi:juv mil ita
Dino Zoff/zoff:juv nap ita
Salvatore Schillaci/toto schillaci:juv int ita
Giuseppe Meazza/guiseppe meazza:juv mil int ita
Emiliano Martínez/damian emiliano martinez/dibu/emi martinez:che ars arg
Joe Hart:mci tot ang
Sergio Romero/sergio german romero:asm mun arg
Denis Cheryshev/denis cerysev:rma sev
Paul Breitner/breitner/breitner paul/p breitner/polo breitner:rma bay all
Alexandre Pato/alex pato/pato:che mil bre
Fabio Capello:juv mil rom ita
John Stones:mci int ang
Alexander Isak:liv bvb
Enzo Jeremías Fernández/enzo fernandez:mci che arg
Daley Blind:mun bay ned
Zbigniew Boniek:juv rom
Jorginho (1964)/jorginho:bay lev bre
Omar Sívori/enrique omar sivori/enrique sivori:juv nap ita arg
Ibrahima Konaté:rma liv fra
Ramón Díaz/ramon angel diaz:asm int nap arg
Youri Tielemans:asm mun
Maarten Stekelenburg/stekelenburg:asm rom ned
Santiago Bernabéu/santiago bernabeu yeste:rma atm esp
Denis Law:mun mci
Julen Lopetegui/julen lopetegui argote/lopetegui:rma fcb esp
Andrew Robertson/andy robertson/andrew henry robertson:liv tot
Ignazio Abate:mil nap ita
Iago Aspas/iago aspas juncal:liv sev esp
Osvaldo Ardiles/osvaldo cesar ardiles/oswaldo ardiles:psg tot arg
Daniele Massaro:mil rom ita
Nigel de Jong:mci mil ned
Hernanes:juv int bre
Norberto Murara Neto/neto/neto murara:fcb ars juv bre
Gunnar Nordahl:mil rom
Julio Salinas/julio salinas fernandez:fcb atm esp
Denzel Dumfries:rma int ned
Álvaro Odriozola/alvaro odriozola arzalluz:rma bay esp
Emre Belözoğlu/emre:atm int
Adrian Mutu:che juv int
Salvatore Sirigu:psg nap sev nic ita
Mario Pašalić:asm che mil
Philippe Senderos/philippe sylvain senderos:ars mil
David Seaman/david andrew seaman:mci ars ang
Siniša Mihajlović/mihajlovic:int rom
Ronald Araújo:fcb liv
Torsten Frings/torsten klaus frings:bay bvb all
Ivan Strinić:mil nap
Alcides Ghiggia/alcides edgardo ghiggia:mil rom ita
Davide Astori:mil rom ita
Steven Pienaar/principito:tot bvb
Abou Diaby/vassiriki abou diaby:om ars fra
Luis Suárez (1935)/luis suarez/luis suarez miramontes/luisito suarez:fcb int esp
Karim Adeyemi/karim david adeyemi:fcb bvb all
Raymond Domenech:psg ol bor str fra
Simone Pepe:juv rom ita
Nahuel Molina/nahuel molina lucero:atm rom arg
Francesco Toldo:mil int ita
Cristian Romero/cuti romero/cristian gabriel romero:atm tot juv arg
Mauricio Isla/huaso:om juv
Juan Alberto Schiaffino/juan schiaffino:mil rom ita
Asmir Begović:che mil
Basile Boli/basile boli gnoyere:om asm fra
Bruno Guimarães/bruno g:ol ars bre
Gerónimo Rulli:om mci mon arg
Brian Laudrup:che mil bay
Simone Perrotta:juv rom ita
Marco Amelia:che mil ita
Abedi Pelé/abedi ayew/abedi ayew pele:om ol lil
Marc Guéhi:mci che ang
Cedric Soares/cedric:ars int por
Hasan Salihamidžić/brazzo/hasan salihamidjitch:juv bay
Marek Jankulovski:mil nap
Matt Busby/alexander matthew busby:mci liv
Federico Balzaretti:juv rom ita
Diego López/diego lopez rodriguez:rma mil sev esp
Willy Caballero/wilfredo caballero:mci che arg
Mykhaylo Mudryk/mykhailo mudryk/mijailo mudryk/mychajlo mudryk/mykhailo petrovych mudryk:che tot
Gonçalo Ramos/goncalo matias ramos:psg mil por
José Altafini/jose joao altafini/mazzola:juv mil nap bre ita
Alessio Romagnoli:mil rom ita
Moacir Rodrigues Santos:atm sev bre
Alejandro Garnacho/alejandro garnacho ferreyra/garnacho:mun che arg
Juan Bernat/juan bernat velasco:psg bay esp
Andreas Isaksson/jan andreas isaksson:mci juv ren
Fabricio Coloccini/fabricio tomas coloccini:atm mil arg
Juliano Belletti/belletti/juliano haus belletti:fcb che bre
Omar Marmoush:mci tot
Mario Yepes:psg mil nan
Marco Tardelli:juv int ita
Cristian Rodríguez:psg atm
Alessandro Altobelli:juv int ita
Wilfried Zaha:ol mun ang
Mathew Ryan/mathew david ryan:ars len rom
Ricardo Zamora/ricardo zamora martinez:rma fcb nic esp
Jimmy Greaves/james greaves/james peter greaves:che tot mil ang
John Charles:juv rom
Pedro Porro:mci tot esp
Antonio Adán/antonio adan garrido:rma atm esp
Alejandro Grimaldo/alex grimaldo:atm lev esp
Riccardo Calafiori:ars rom ita
Harald Schumacher/toni schumacher/harald anton schumacher/toni schuhmacher:bay bvb all
Anthony Réveillère:ol nap ren
Martin Petrov/martin petrow:atm mci
Albert Riera/albert riera ortega:mci liv bor esp
Martín Montoya/martin montoya torralbo:fcb int esp
Jean Tigana/amadou jean tigana/jean amadou tigana:om ol bor fra
Javi García/francisco javier garcia/javier garcia:rma mci esp
Nicolás González/el chori/nico/nico gonzalez/nicolas gozalez/nicolas ivan gonzalez:atm juv arg
Martin Dúbravka:mun tot
Morgan Rogers/morgan elliot rogers:mci che ang
Michael Rummenigge:bay bvb all
Alen Halilović:fcb mil
Alex Manninger/alexander manninger:ars liv juv
Geremi Njitap/geremi:rma che
Jordi Cruijff/jordi cruyff/cruyff/johan jordi cruijff/johan jordi cruyff:fcb mun ned
Scott Carson/scott paul carson:mci liv ang
Pat Jennings:ars tot
Nicolas Nkoulou:om ol asm
Héctor Scarone:fcb int
Ray Clemence/raymond neal clemence:liv tot ang
Sandro Tonali/sandro crivellari tonali:tot mil ita
Diego Llorente:rma rom esp
Mario Lemina:om juv nic
Lee Kang-in/kang in lee/kangin lee/lee gang in/lee kangin:psg atm
Andrés Palop/andres palop cervera:sev lev
Dario Šimić:asm mil int
Santiago Arias/santiago arias naranjo:atm lev
Jeison Murillo:fcb int
Douglas Luiz:mci juv bre
Urby Emanuelson:mil rom ned
Dino Baggio:juv int ita
Franco Causio:juv int ita
Joshua Zirkzee/joshua orobosa zirkzee:mun bay ned
Diego Laxalt/diego sebastian laxalt:mil int
Álvaro Fernández/alvaro fernandez carreras/alvaro carreras:rma mun esp
Vito Mannone:asm ars lil ita
Glenn Hoddle:asm che tot ang
Graeme Souness/graeme james souness:liv tot
Tom Starke/tom peter starke:bay lev all
Pape Gueye/pape alassane gueye:om sev
Noah Okafor:mil nap
Jean-Clair Todibo:fcb len nic fra
Youssouf Fofana:asm mil sev str fra
Curtis Jones/curtis julian jones:liv int ang
Felix Nmecha/felix kalu nmecha:mci bvb all
Bertrand Traoré/bertrand isidore traore:ol che
Danny Drinkwater/daniel drinkwater/daniel noel drinkwater:mun che ang
Serhou Guirassy/serhou yadaly guirassy:bvb lil ren
Cengiz Ünder:om rom
Aliou Cissé:psg lil mon
Carlos Gamarra/gamarra:atm int
Cosmin Contra/cosmin marius contra:atm mil
Iván Helguera:rma rom esp
Rolando Jorge Pires da Fonseca/rolando:om int nap por
Gabriel Paletta/gabriel alejandro paletta:liv mil ita
Thomas Berthold:bay rom all
Amauri:juv nap ita
David Pizarro:mci int rom
Lukáš Hrádecký/hradecky lukas:asm lev
Cristian Ansaldi/cristian daniel ansaldi:atm int arg
Nico González/nicolas gonzalez iglesias:fcb mci esp
Fraizer Campbell/fraizer lee campbell:mun tot ang
Michael Rensing:bay lev all
Vanja Milinković-Savić:mun nap
Zoltán Czibor:fcb rom
Armand Traoré/armand mouhamed traore:ars juv
Tom Huddlestone/thomas andrew/thomas andrew huddlestone:mun tot ang
Andrei Kanchelskis/andrej kancelskis/andrei kantchelskis:mun mci
Kurt Hamrin/kurt roland hamrin:juv mil nap
Fulvio Collovati:mil int rom ita
Daniel Bertoni/ricardo daniel bertoni:nap sev
Tarcisio Burgnich:juv int nap ita
Strahinja Pavlović:asm mil
Juan Eduardo Esnáider/juan esnaider:rma atm juv arg
Samuel Osei Kuffour/samuel kuffour:bay rom
Milos Kerkez:liv mil
Ethan Nwaneri/ethan chidiebere nwaneri:om ars bvb ang
Víctor Muñoz/victor munoz villanueva:rma liv esp
Ayyoub Bouaddi:mci lil
Patrik Berger:liv bvb
Jason Denayer/jason gregory denayer:ol mci
Roberto De Zerbi/de zerbi/dezerbi/rdz:mil nap ita
Axel Tuanzebe:mun nap
Steve Sidwell/steven sidwell/steven james sidwell:che ars ang
Nicolò Zaniolo/niccolo zaniolo:int rom ita
Amine Gouiri/amine ferid gouiri:om ol ren nic
Sergio Gómez/sergio gomez martin:mci bvb esp
Robert Jarni:rma juv
Mauricio Pellegrino:fcb liv arg
Bernard Lama:psg lil len ren fra
Pietro Vierchowod:juv mil rom ita
Viv Anderson:mun ars ang
Nicolás Gaitán/nisola gaitani/nico gaitan:atm lil arg
Giovanni Ferrari:juv int ita
Christophe Jallet:psg ol nic fra
Bouna Sarr/bouna junior sarr:om bay
Pietro Anastasi:juv int ita
Felice Borel/borel ii/felice placido borel:juv nap ita
Renato Veiga:che juv por
Luis Alberto/luis alberto romero:liv sev esp
Jesper Grønkjær:atm che
Fabrizio Ravanelli:om juv ita
Terry Venables/el tel/p b yuill/terence frederick venables:che tot ang
Albert Ferrer/albert ferrer llopis:fcb che esp
Chancel Mbemba/chancel mbemba mangulu/chancel/chancel mangulu mbemba/demi dieu/justice de dieu:om lil
Felipe Caicedo/felipe caicedo boom:mci int
Manuel Amoros:om ol asm fra
Sunday Oliseh/sunday ogochukwu oliseh:juv bvb
Roberto Boninsegna:juv int ita
Loïs Openda/ikoma lois openda:ol juv len
Karl-Heinz Schnellinger:mil rom all
Ciprian Tătărușanu/anton ciprian tatarusanu:ol mil nan
Pierre Kalulu/pierre kalulu kyatengwa:juv mil fra
Liam Delap/liam rory delap:mci che ang
Pape Matar Sarr/pape sarr:tot juv
Roméo Lavia:mci che
Christophe Galtier:om lil fra
Allan Saint-Maximin:asm len ste nic
Seko Fofana/seko mohamed fofana/sekou fofana:mci len ren
Clément Grenier:ol rom ren fra
Tosin Adarabioyo:mci che tot ang
Nemanja Radonjić:om rom
Matt Turner/matthew charles turner:ol ars
Valeri Bojinov/valeri bozinov/waleri boschinow/valeri bozhinov:mci juv
Patrik Andersson:fcb bay
Jacek Bąk:ol len
Reto Ziegler/reto pirmin ziegler:tot juv
Peter Beardsley:mun mci liv ang
Emiliano Insúa:atm liv arg
Sergej Barbarez:bvb lev
Lorenzo Buffon:mil int ita
Luigi Allemandi:juv int rom ita
Djed Spence:tot int ren ang
Kamil Grabara/kamil mieczyslaw grabara:liv juv
Matěj Kovář:mun lev
Nicola Zalewski:int rom
Iliman Ndiaye:om mci
Valentín Barco/colo barco:che sev str arg
Mamadou Sarr:ol che str
Maghnes Akliouche:psg asm fra
Marc Guiu/marc guiu paz:fcb che esp
Angelo Di Livio:juv rom ita
Manolo Gabbiadini:juv nap ita
Andrea Poli:mil int ita
Freddy Rincón:rma nap
Marcelo Gallardo/marcelo daniel gallardo:psg asm arg
Charles Itandje/charles hubert itandje:liv len
David Platt/david andrew platt:ars juv ang
Alfonso Pérez/alfonso perez munoz/alfonso:om rma fcb esp
Quinton Fortune:atm mun
Ray Wilkins/raymond colin wilkins:psg mun che mil ang
Matías Almeyda/matias jesus almeyda:int sev arg
Khéphren Thuram-Ulien/khephren thuram:asm juv nic fra
Andrey Santos:mun che str bre
Diego Moreira:ol che mil str
Chuba Akpom/chuba amechi akpom:ars lil ang
Oréstis Karnézis/orestis spyridon karnezis:lil nap
Sabri Lamouchi:om asm int fra
Benjamin Stambouli:psg tot mon fra
Lee Young-pyo/lee yong pyo:tot bvb
Francisco Mérida Pérez/fran merida:atm ars esp
Paolo De Ceglie:om juv ita
Matteo Ferrari:int rom ita
Alain Boghossian/alain regis boghossian/boghossian:om nap fra
Rafael Martín Vázquez/martin vazquez:om rma esp
Giovanni Galli:mil nap ita
Aldo Serena:juv mil int ita
Mitchell Weiser/mitchell elijah weiser:bay lev all
Hannibal Mejbri:mun sev
Manuel Friedrich:bvb lev
Philipp Degen:liv bvb
Luis del Sol:rma juv rom esp
Emil Audero/emil audero mulyadi:juv int
Gerson/gerson santos putin:om rom bre
Rey Manaj:fcb int
Odsonne Édouard:psg len fra
Herbert Prohaska:int rom
Steven Caulker/steven roy caulker:liv tot ang
Tal Ben Haim:mci che
Danny Murphy/daniel ben murphy:liv tot ang
Gilberto:tot int bre
Cristiano Zanetti:juv int rom ita
César Sánchez/cesar sanchez dominguez/cesar:rma tot esp
Iván de la Peña/lopelat:om fcb esp
Florin Răducioiu/florin valeriu raducioiu:asm mil
Claudio Reyna:mci lev
Eusebio Sacristán/eusebio sacristan mena/pepu:fcb atm esp
Yuri Berchiche/yuri berchiche izeta:psg tot esp
Guglielmo Vicario:tot juv ita
Amarildo Tavares da Silveira/amarildo:mil rom bre
Dirceu/jose dirceu guimaraes/dirceu jose guimaraes/jose guimaraes dirceu:atm nap bre
Amedeo Amadei:int nap rom ita
Nicola Berti:tot int ita
Mauro Bellugi:int nap ita
Pierino Prati:mil rom ita
Aymen Abdennour:om asm
Eike Immel/eike heinrich immel:mci bvb all
Jesús María Pereda/jesus pereda:rma fcb sev esp
Neal Maupay:om sev ste nic fra
Carlos Baleba:mun lil
Vladimir Jugović:asm atm juv int
Rabiu Afolabi:asm nap
Sandro Salvadore/alessandro salvadore:juv mil ita
Mattia Caldara:juv mil ita
Emiliano Viviano:ars int ita
Nick Barmby:liv tot ang
Cristiano Marques Gomes/cris/cristiano marques gomez:ol lev
Nicola Legrottaglie/legrottaglie/nicola le grottaglie:juv mil ita
Santiago Ezquerro/santi ezquerro:fcb atm esp
Leandro Cufré/cufre/leandro damian cufre:asm rom arg
Patrick Müller/patrick mueller:ol asm juv
Efraín Juárez:rma fcb
Marco Motta:juv rom ita
Josep Samitier/jose samitier/josep samitier vilalta/pepe samitier/samitier:rma fcb nic esp
Florent Sinama-Pongolle/florent sinamapongolle/sinama pongolle:atm liv ste fra
José Chamot/jose antonio chamot:atm mil arg
Fodé Ballo-Touré:asm mil lil
Igor Dobrovolski/igor dobrovolskij/igor iwanowitsch dobrowolski/igor dobrovolsky/igor ivanovich dobrovolski/igor ivanovich dobrovolsky:om atm
Guy Demel/guy roland demel:ars bvb
Matías Kranevitter/claudio matias kranevitter:atm sev arg
Bernard Genghini/bernard francis genghini:om asm ste bor fra
Søren Lerby:asm bay
Francisco Buyo/francisco buyo sanchez/paco buyo:rma sev esp
Giuseppe Giannini:nap rom ita
Alberto Botía/eleni:fcb sev esp
Luis Milla/luis milla aspas:rma fcb esp
Angelo Domenghini:int rom ita
Lucas Silva Borges/lucas silva:om rma bre
Sávio Moreira de Oliveira/savinho/savio:mci tot bre
Andrea Bertolacci:mil rom ita
Benjamin Moukandjo/benjamin moukandjo bile:asm len ren
Pablo García/pablo gabriel garcia:rma mil
Andrea Dossena:liv nap ita
Ümit Davala/uemit davala:mil int
Marco Donadel:mil nap ita
Salif Diao/salif alassane diao:asm liv
Liam Brady:ars juv int
Richard Wright/richard ian wright:mci ars ang
Michaël Cuisance/mickael cuisance:om bay len fra
Mick McCarthy/michael joseph mccarthy:ol mci
Didier Six/dundar siz:om len str fra
Billy Meredith/william henry meredith/william meredith:mun mci
Tony Cascarino:om che
Antonio Mirante:juv mil rom ita
Saud Abdulhamid:len rom
Reinier/reinier jesus carvalho:rma bvb bre
Romeo Benetti/benetti ii:juv mil rom ita
Jair da Costa/jair:int rom bre
Tommaso Rocchi:juv int ita
Yvon Le Roux:psg om asm nan fra
Koni De Winter:juv mil
Ethan Mbappé/ethan mbappe lottin:psg lil fra
Sergi Gómez:fcb sev esp
Vivian John Woodward/vivian woodward:che tot ang
Pierluigi Gollini:tot nap rom ita
George Graham:mun che ars
Nacer Barazite:asm ars ned
Niall Quinn/niall john quinn:mci ars
Jesper Blomqvist:mun mil
Joe Jordan/joseph jordan:mun mil
Benoît Pedretti:om ol lil fra
José Manuel Jurado:rma atm esp
Carl Medjani:asm liv
Stefano Tacconi:juv int ita
Marco Andreolli/marco giancarlo andreolli:int rom sev ita
Danijel Ljuboja:psg len nic str
Gerard López Segú/gerard lopez/gerard lopez segurra/lopez gerard:asm fcb esp
Héctor Rial:om rma esp
Ilie Dumitrescu:tot sev
Rubén Sosa/ruben sosa ardaiz:int bvb
John Sivebæk/sivebaek:asm mun ste
Alex Teixeira/alex teixeira santos:liv int bre
Larbi Benbarek/larby ben barek/larbi ben barek/larbi ben mbark:om atm fra
Renato Ibarra:rma fcb
Pablo Marí/pablo mari villar:mci ars esp
Pietro Ferraris/pietro ferraris ii:int nap ita
Pietro Serantoni:juv int rom ita
Gabriel Vasconcelos Ferreira/gabriel:mil nap bre
Arthur Vermeeren/arthur denis vermeeren:om atm
Ayden Heaven:mun ars ang
Marcus Bettinelli:mci che ang
Ivo Grbić:atm lil
Henri Bedimo/henri bedimo nsame:om ol len mon
David Ngog:psg liv fra
Paul Konchesky/paul martyn konchesky:liv tot ang
Olivier Kapo:asm juv fra
Marc Crosas/marc crosas luque:ol fcb esp
Milenko Ačimovič/mile acimovic:tot lil
Jim Leighton/james leighton:mun ars
Valère Germain:om asm nic mon fra
Rod Fanni/rod dodji fanni/rod fanny:om len ren nic fra
Ciriaco Sforza:int bay
Alex Stepney/alexander cyril stepney:mun che ang
Andrea Petagna:mil nap ita
Morgan Amalfitano:om lil ren fra
Leonardo Balerdi/leo balerdi/leonardo balerdi rosa:om bvb rom arg
Nevio Scala:mil int rom ita
Laurie Cunningham/laurence paul cunningham:om rma mun ang
Ray Kennedy/raymond kennedy:ars liv ang
Ugo Locatelli:juv int ita
Luca Pellegrini:juv rom ita
Wilson Oruma:om len
Daniele Padelli:liv int ita
Frank Stapleton/francis anthony stapleton/francis stapleton:mun ars
Joey Jones/joseph patrick jones:che liv
Abdoulay Konko:juv sev fra
Stuart Taylor/stuart james taylor:mci ars ang
Nicolas Douchez/nicolas pascal douchez:psg len ren fra
Øyvind Leonhardsen:liv tot
Pierre Womé/pierre nlend wome:int rom
Manu del Moral/manuel del moral:atm sev esp
Bernardo Corradi:mci int ita
Yassine Benzia:ol lil
Bruno Uvini/bruno uvini bortolanca:tot nap bre
Ezekiel Fryers/zeki fryers:mun tot ang
Samed Yesil/samet yesil:liv lev all
Franco Selvaggi:int rom ita
Jonas Thern:nap rom
Fernando De Napoli:mil nap ita
Brian Kidd:mun mci ars ang
Ivan Cavaleiro:asm lil
Aristide Guarneri/aristide guarnieri:int nap ita
Issa Kaboré:om mci
Tommy Docherty/thomas henderson docherty:che ars
Yan Couto/yan bueno couto:mci bvb bre
Miguel Gutiérrez/miguel gutierrez ortega:rma nap lev esp
Harald Nielsen:int nap
Lucas Chevalier/lucas eugene chevalier:psg lil fra
Joaquín Peiró:atm int rom esp
Yvon Douis:asm lil
Michael Tarnat:mci bay all
Ezequiel Ponce/ezequiel ponce martinez:lil rom arg
Julio Alberto Moreno/julio alberto:fcb atm esp
Dejan Petković:rma sev
Jérémie Boga:che juv ren nic
Olivier Ntcham/jules olivier ntcham/olivier jules ntcham:om mci
Gaï Assulin/assulin/gai assouline/gai yigaal assulin:fcb mci
Houssine Kharja:int rom
Luciano Galletti/luciano martin galletti:atm nap arg
Matteo Brighi:juv rom ita
Vedran Runje/runje:om len
Ousmane Dabo:asm mci int ren fra
Fabián Carini/hector carini:juv int
Márton Fülöp:mci tot
Antonio Valentín Angelillo/antonio angelillo:mil int rom ita arg
Alemão:atm nap bre
Edgar Ié/edgar miguel ie/edgar miguel le:fcb lil nan por
Ishak Belfodil/isaak belfodil:ol int
Carlo Ceresoli:juv int ita
Ramón Grosso/ramon moreno grosso:rma atm esp
Giuliano Sarti:juv int ita
Nigel Clough/nigel howard clough:mci liv ang
Benjamin Lecomte/benjamin pascal lecomte:asm atm mon fra
Rubén Olivera:atm juv
Nelson Vivas/nelson claudio vivas:ars int arg
Djimi Traoré:om asm liv len ren
István Nyers/nyers i:fcb int rom
Francisco Gallego/gallego:fcb sev esp
Frode Grodås:che tot
Faiq Bolkiah/faiq jefri bolkiah:che ars
Óscar Rodríguez Arnaiz/oscar:rma sev esp
Max Tonetto:mil rom ita
Adolfo Valencia/el tren:atm bay
Joseph-Désiré Job/joseph desiree job:ol len nic
Ricardo Faty/ricardo william faty:rom lev nan str
Simone Verdi:mil nap ita
Ricardo López/ricardo/ricardo lopez felipe:atm mun esp
Lucien Muller/lucien muller schmidt:rma fcb str fra
Igor Chalimov/igor shalimov/igor salimov/igor mihailovich shalimov/igor mikhaylovich shalimov:int nap
Pietro Arcari:mil nap ita
Francesco Antonioli/francesco stefano antonioli:mil rom ita
Sebastiano Nela:nap rom ita
Valentín Carboni:om int arg
Lluís Carreras Ferrer/luis carreras/lluis carreras:fcb atm esp
Daniel Xuereb/xuereb:psg om ol len mon fra
Pol Lirola:om juv esp
Frédéric Veseli/freddie veseli/frederic shtjefan veseli:mun mci
Carlos Vinícius:asm tot nap bre
Guglielmo Stendardo:juv nap ita
Miguel Reina/miguel reina santos:fcb atm esp
Lamine Diatta:om ol ren ste
Andrea Carnevale/andrea alessandro carnevale:nap rom ita
Tony Sylva/tony mario sylva:asm lil
Aldo Maldera:mil rom ita
Sammy McIlroy/samuel baxter mcilroy:mun mci
Martín Ventolrá/marti ventolra:fcb sev esp
Nolan Roux:lil len ste
Konrad de la Fuente:om fcb
Heiko Herrlich:bvb lev
Mirko Votava/miroslav votava:atm bvb all
Salva Ballesta/salvador ballesta/salvador ballesta vialcho/salvador salva:atm sev esp
Renato Olmi:juv int ita
Fulvio Bernardini:int rom ita
Mario Gila/mario gila fuentes:rma mil esp
Bryan Zaragoza:bay rom esp
Omari Hutchinson:che mil
Marcel Tisserand/jany emile:asm len
Adama Traoré/adama noss traore/adama n traore/adama traore ii:asm lil
William Ayache:psg om nan nic bor mon fra
Djamel Belmadi:psg om mci
Geovanni/geovanni deiberson mauricio:fcb mci bre
Jim Brown/james brown:mun tot
Dave Beasant:che tot ang
Edgar Salli:asm len
Juan Bautista Agüero:rma sev
Frédéric Piquionne/frederic michel piquionne/piquionne:ol asm ren ste
Brice Dja Djédjé/brice djadjedje:om len
Clément Chantôme/clement chamtome:psg len ren bor fra
Angelo Sormani/angelo benedicto sormani:mil nap rom ita
Sandro Puppo:int rom ita
Franck Sauzée/frank sauzee:om asm str mon fra
Salvatore Bagni/bunuelo:int nap ita
Niclas Jensen:mci bvb
Francesco Moriero:int nap rom ita
Júlio César da Silva/julio cesar:juv bvb mon bre
Mark Hateley/mark wayne hateley:asm mil ang
Pietro Paolo Virdis/paolo virdis/pietro virdis:juv mil ita
Fabio Cudicini:mil rom ita
Luigi De Agostini:juv int ita
Marcos Alonso Peña:fcb atm esp
Mika Biereth/mika miles biereth:asm ars ang
Delfí Geli:fcb atm esp
Aarón Anselmino:che bvb str arg
Luciano Spinosi/spinosi ii:juv mil rom ita
Dro Fernández/pedro fernandez sarmiento/dro:psg fcb esp
Ibrahim Amadou:lil sev
Zé Elias:int lev bre
Giorgio Ghezzi:mil int ita
Caio Henrique/caio:asm atm bre
Hervé Koffi/koffi kouakou/kouakou herve koffi/herve kouakou koffi/kouakou koffi:lil len
Stephy Mavididi/stephy alvaro mavididi:ars juv mon
Éric Di Meco:om asm fra
Antonio Chimenti:juv rom ita
Michele Di Gregorio:juv int ita
Patrice Loko:psg ol nan mon fra
Steve Marlet:om ol fra
Moussa Maazou/ouwo moussa maazou:asm len bor
Cyril Domoraud:om asm mil int bor
Markus Feulner:bay bvb all
Juan Marrero Pérez:rma fcb esp
Evaristo de Macedo/evaristo macedo:rma fcb bre
Walter Junghans:bay lev all
Jean Djorkaeff:psg om ol fra
Mounir Obbadi:psg asm lil nic
Ottavio Bianchi:mil nap ita
Lionello Manfredonia:juv rom ita
Pierre Issa:om che
Giuseppe Galderisi:juv mil ita
François Omam-Biyik:om len ren
Ronny Rosenthal/rocket ronny/roni rozental/ronnie rosenthal:liv tot
Aldo Donati:int rom ita
Miquel Soler:rma fcb atm sev esp
Gino Pivatelli:mil nap ita
Eulogio Martínez/eulogio martinez ramiro/eulogio ramiro martinez:fcb atm esp
Massimo Carrera:juv nap ita
Bruno Mora:juv mil ita
Tyler Morton:ol liv ang
Alejo Véliz:tot sev arg
Derek Kevan/derek tennyson kevan:mci che ang
Egisto Pandolfini:int rom ita
Paolo Barison:mil nap rom ita
Mouhamadou Dabo:ol sev ste
Riccardo Carapellese:juv mil ita
Youssouf Koné:ol lil
Florent Balmont:ol lil nic
Sylvain N'Diaye/sylvain n diaye:om asm lil bor
Ramón Heredia:psg atm arg
Marcel Artelesa:om asm nic fra
Grégory Sertic:om len bor fra
Michele Pazienza:juv nap ita
Agostino Di Bartolomei:mil rom ita
Laurent Bonnart/laurent noel bonnart:om asm lil fra
Manuele Blasi:juv nap rom ita
Juan Velasco/juan velasco damas:atm sev esp
Blaž Slišković:om len ren
Roberto Tricella:juv int ita
Mickaël Madar/michael madar:psg asm fra
Steve McMahon:mci liv ang
Clive Allen/clive darren allen:mci che ars tot bor ang
Lucas Bernardi/lucas ademar bernardi:om asm arg
Paul Parker/paul andrew parker:mun che ang
John Bostock/john joseph bostock:tot len ang
Julien Duranville:ol bvb
Enrique Mateos/enrique mateos mancebo:rma sev esp
Jean-François Domergue:om ol lil bor fra
Guillaume Bieganski:lil len
Jean-François Larios:ol atm ste nic str mon fra
Mark Robins/mark gordon robins:mun mci ang
Michael Robinson/m j robinson/m robinson/michael j robinson/michael john robinson/robinson michael john:mci liv
Rafael Lesmes:rma atm esp
Toni Jiménez/antonio jimenez sistachs:fcb atm esp
Sebastián Losada:rma atm sev esp
Alain Couriol:psg asm fra
Marc Valiente:fcb sev esp
Leandro Remondini:mil nap ita
Sergio Gori/bobo gori:juv int ita
Giampaolo Menichelli:juv rom ita
Paul Dickov:mci ars
Willem Geubbels:ol asm nan
Ahmed Kantari:psg len str
Wallace Oliveira dos Santos:che int bre
Bernd Dreher:bay lev all
Juan Carlos Unzué:fcb sev esp
Antonio Núñez/antonio nunez tena:rma liv esp
Reynald Pedros:om ol nap nan mon fra
Erland Johnsen:che bay
Tommy Lawton/thomas lawton:che ars ang
Gil Rui Barros/rui barros:om asm juv por
Guy Lacombe:lil len ren nan
David Rocastle/david carlyle rocastle:mci che ars ang
Bernard Chiarelli:lil len
Esteban/esteban suarez/esteban andres suarez:atm sev esp
CJ Egan-Riley:om mci ang
David Fairclough:mci liv ang
Gérard Soler:asm lil ren bor str
Younousse Sankharé:psg lil bor
Gianluca Caprari:int rom ita
Roberto Colombo:mil nap ita
Stéphane Bruey:ol asm
Neil Sullivan:che tot
Juan Martín Mujica/juan mujica:lil len
Eddie McGoldrick:mci ars
Rolland Courbis:om asm fra
Ilija Pantelić/ilja pantelic:psg om
Massimo Taibi:mun mil ita
Sergio Bernardo Almirón/sergio almiron:asm juv arg
Hamed Junior Traoré:om nap
Kizito Musampa/kiki musampa:atm mci bor ned
Mario David:mil rom ita
Eugenio Corini:juv nap ita
Franck Jurietti:om ol asm bor fra
Allan Nielsen:tot bay
Javi Moreno:atm mil esp
Nestor Combin:ol juv mil fra
Nando Muñoz/nando/fernando munoz:rma fcb sev esp
Kévin Malcuit:asm lil nap ste
Mal Donaghy/malachy martin donaghy:mun che
Alberto Bigon/albertino bigon:mil nap ita
Mame Baba Thiam/mame thiam:juv int
Gordon Durie/gordon scott durie:che tot
Gilles Grimandi/gilles grimaldi:asm ars fra
Dimas Teixeira/dimas:om juv por
Bobby Smith:che tot ang
Luca Fusi/luca danilo fusi:juv nap ita
David Johnson/david edward johnson:mci liv ang
Michael Brown/michael robert brown:mci tot ang
John Hollins/john william hollins:che ars ang
Laurent Fournier:psg om ol ste bor fra
Jaime Lazcano/jaime lazcano escola:rma atm esp
Jimmy Rimmer/james rimmer/john james rimmer/john rimmer:mun ars ang
Shaun Goater:mun mci
Albert Guðmundsson/albert sigurdur gudmundsson:ars mil nic
Jordan Ikoko:psg len
Luigi Sartor:juv int rom ita
Zinédine Machach:om nap fra
Pier Luigi Pizzaballa/pierluigi pizzaballa:mil rom ita
Enrico Rivolta:mil int nap ita
Júlio César Santos Correa/julio cesar:rma mil bre
Eduardo Costa:om asm bor bre
Spartaco Landini:int nap ita
William Vainqueur/william jacques vainqueur:om asm rom nan fra
Luigi Simoni/gigi simoni:juv nap ita
Carlo Galli/gian carlo galli/giancarlo galli:mil rom ita
Piero Pastore/pietro pastore/pietro mario pastore:juv mil rom ita
Saul Malatrasi:mil int rom ita
Antonio López Habas:atm sev esp
Víctor Benítez/victor benitez morales:mil int rom
Enzo Robotti:juv rom ita
Salvatore Aronica:juv nap ita
Jean Lucas Oliveira:ol asm
Jérémy Clément:psg ol ste fra
Graham Rix/graham cyril rix:che ars ang
Borja López/borja lopez menendez:asm fcb esp
Dino Da Costa:juv rom ita
Antonio Vojak/antonio vogliani/vojak i:juv nap ita
Arthur Zagré:psg asm
Giulio Donati:int lev ita
Pablo Alfaro/pablo alfaro armengot:fcb atm sev esp
Isaac Lihadji:om lil fra
Maurizio Ganz:mil int ita
Richard Dutruel/richard philippe dutruel:psg fcb str fra
Federico Magallanes:rma sev
Justo Tejada:rma fcb esp
Ruben Buriani:mil nap rom ita
Kevin Stewart:liv tot
Bruno Garzena:juv nap ita
David Herd/david george herd:mun ars
Fran González:rma sev esp
Mathieu Gorgelin:ol len
John Metgod/johannes metgod:rma tot ned
Jules Bocandé/jules francois bocande/lenfant de ziguinchor:psg len nic
Jean-Eudes Maurice:psg len
Jacques Grimonpon:ol lil bor
Luigi Cevenini/cevenini iii:juv mil int ita
Daniel Leclercq:om len fra
Juan Carlos/juan carlos rodriguez:fcb atm esp
Pascal Olmeta:om ol fra
Ángel Arocha/angel arocha guillen:fcb atm esp
Terry Phelan:mci che
Allenby Chilton:mun liv ang
Michael Thomas/michael l thomas/michael lauriston thomas:ars liv ang
Toifilou Maoulida/maoulida:om asm len ren mon fra
Viktor Klonaridis/victor klonaridis/viktoras klonaridis/dorian victor klonaridis:lil len
Luis Marín Sabater:rma atm esp
Rudy Riou:om len nan mon fra
Leandro Rinaudo:juv nap ita
Luís Vinício:int nap bre
Marcel Domingo:om atm nic fra
André Guy:ol lil ren ste
Renato Civelli:om lil nic arg
Tyrone Mears/tyrone robert mears:om mci
Rodrigo Fabri:rma atm bre
Fabrice Abriel:psg om nic fra
Julien Rodriguez:om asm fra
Johnny Carey/john joseph carey:mun mci liv
Nicola Pozzi:mil nap ita
Rui Fonte:ars lil por
Bruno Pesaola:nap rom ita
Neil Ruddock/neil razor ruddock:liv tot ang
Arcadio Venturi:int rom ita
Paul Walsh:mci liv tot ang
François Brisson:psg om ol lil len str fra
Max Woosnam/maxwell woosnam:mci che ang
Yaw Yeboah:mci lil
Pruden/pruden sanchez:rma atm esp
Gipo Viani/giuseppe viani/giuseppe ferruccio viani:juv int ita
Christian Perez:psg asm lil mon fra
Rino Ferrario:juv int ita
Rémy Descamps:psg ol nan fra
Canário:rma sev bre
Gilles Rousset:om ol ren fra
Manuel Anatol/manuel anatol aristegi:rma atm mon fra
Thierry Laurey:psg om ste mon fra
Ottavio Bugatti:int nap ita
Grégory Vignal:liv len ren mon fra
Christopher Wreh:asm ars
Romain Faivre/romain jordan faivre:ol asm
Christian Nerlinger:bay bvb all
Enrique de Lucas Martínez/enrique de lucas:psg che esp
Frank Swift/frank victor swift:mci liv ang
Marco Branca:int rom ita
Carlo Carcano:int nap ita
José García Calvo:rma atm esp
Marcial Pina:fcb atm esp
Juan Antonio Ipiña:rma atm esp
Francesco Romano:mil nap ita
Ignace Kowalczyk:om len fra
Abdulay Juma Bah/juma bah:mci len nic
Mohammed Ali Amar/nayim:fcb tot esp
Alberto Orlando:nap rom ita
Lazare Gianessi:asm len
Jovan Kirovski:mun bvb
Mark Kennedy/mark john kennedy:mci liv
Franck Dumas/frank dumas:om asm len fra
Sandy Turnbull/alexander turnbull:mun mci
Jordi López:rma sev esp
Xercès Louis:ol len bor
Michele Padovano:juv nap ita
Judilson Mamadu Tuncará Gomes/pele:asm mil
Pierino Fanna/pietro fanna:juv int ita
Éric Roy:om ol nic fra
Quique Estebaranz:fcb sev esp
André Luiz Moreira:psg om bre
Jovan Stanković:om atm
John Scales:liv tot ang
Kouadio-Yves Dabila:asm lil
Guido Gratton:int nap ita
Juan Artola:rma sev esp
Alex Nyarko/alexander nyarko:psg asm len
Paco Llorente/francisco llorente gento:rma atm esp
Patxi Ferreira/francisco ferreira colmenero:atm sev esp
Tallo Gadji/junior tallo/tallo:lil rom
Lámbros Choútos/lampros choutos/choutos lampros:int rom
Carlos Antonio Muñoz Cobo/carlos munoz cobo:fcb atm esp
Jürgen Röber/hans jurgen rober:bay lev all
Gary Kagelmacher/kagelmacher gary:asm rma
Erik Meijer/meijer:liv lev ned
Ronan Le Crom:psg len ste fra
Matteo Contini:mil nap ita
Alberto Rivera Pizarro/alberto rivera:om rma esp
Ben Thatcher:mci tot
Jean Onana:om lil len bor
Sergio Porrini:juv mil ita
Bruno Nicolè:juv rom ita
Renato Cappellini:int rom ita
Jean-Luc Sassus:psg ol ste fra
Martín Satriano:ol int len
Robinio Vaz:om rom fra
Riza Lushta:juv nap
Pierre Flamion/pierre emile flamion:om ol fra
Laurent Robuschi/laurent robuschy:om asm bor fra
Nano:fcb atm esp
Massimo Mauro:juv nap ita
Dario Bonetti:juv mil rom ita
Luciano Chiarugi:mil nap ita
Jorge Alberto Mendonça/jorge mendonca:fcb atm por
Hugo Leal:psg atm por
Marco Ferrante:int nap ita
Étienne Sansonetti:om asm fra
Andrea Pazzagli:mil rom ita
Cristóbal Parralo/cristobal parralo aguilera:psg fcb esp
Thierry Ambrose:mci len
Mehdi Tahrat:lil len
Mohammed Gargo:bay bvb
Gaëtan Perrin:ol lil
Ronnie Ekelund/ronnie michael ekelund:fcb mci
Mirsad Hibić:atm sev
Andrés Guglielminpietro/andreas guglielminpietro/guglielminpietro/guly:mil int arg
Pedro Jaro/pedro luis jaro:rma atm esp
Jean-Pierre Tokoto/tokoto:psg om bor
Yasser Hussain/hussein yasser:mun mci
Peter Nicholas:che ars
Moussa Saïb:asm tot
Kaba Diawara:psg om ars ren nic bor
Pierre Lechantre:om asm lil len fra
Domenico Morfeo:mil int ita
Markus Münch:bay lev all
Gaspar Rubio:rma atm esp
Ahmed Madouni/ahmed reda madouni:bvb lev nan mon
Renato Buso:juv nap ita
Athirson Mazzoli e Oliveira/athirson:juv lev bre
René Marsiglia:lil len nic
Martin Kree:bvb lev
Jimmy Ross/james daniel ross:mci liv
Marley Aké:om juv fra
Peter Barnes/peter simon barnes/simon engel:mun mci ang
Marco Grassi:ol asm ren nic
David Hellebuyck:psg ol ste nic fra
Yanko Daucik/daucik yanko/yanko daucik ciboch:rma atm esp
Guillaume Warmuz:om asm ars bvb len fra
Michele Serena:atm juv int ita
Cristian Zenoni/christian zenoni/cristiano zenoni:juv mil ita
Ayman Azhil:bvb lev
Ferdinando Coppola:mil nap rom ita
Rodrigo Defendi:tot rom bre
Devis Vásquez:mil rom
James Scanlon:mun ars
Jean-Marc Furlan:ol len bor mon
Zachary Athekame/zachary christopher athekame:ol mil
Sergio Battistini:mil int ita
Roger Magnusson:om juv
Gilberto Noletti:juv mil ita
Farès Bahlouli:ol asm lil
Flavio Emoli:juv nap ita
Jérôme Alonzo/jerome sebastien alonzo:psg om nan ste nic fra
Francesco Colonnese:int nap rom ita
Dave Halliday:mci ars
Jesús Landáburu:fcb atm esp
Pepín/jose machin/pepin machin:fcb rom
Eduardo Ricagni:juv mil ita
Pegguy Arphexad:om liv lil len fra
Lawrence Vigouroux/lawrence ian vigouroux:liv tot
Alan Brazil/alan bernard brazil:mun tot
Jean-Eudes Aholou:asm lil ste str
Marc Gual/marc gual huguet/vagazo:fcb sev esp
Patrick Blondeau:om asm bor fra
Pablo Calandria/pablo ignacio calandria:om len arg
Joseph Dines/james dines/joseph frank dines/joseph james dines:ars liv ang
José Quirante:rma fcb esp
Les Allen/leslie william allen:che tot ang
Paolo Tramezzani:tot int ita
Rafael Batista Hernández/felo:rma sev esp
Emanuele Belardi:juv nap ita
Patrice Luzi:asm liv ren fra
Alberto Bertuccelli:juv rom ita
Jean-Paul Rostagni:psg asm nic bor fra
Benoît Cauet:psg om int nan fra
Enrico Canfari:juv mil ita
József Viola:juv int
Stéphane Porato/stephane patrick porato:om asm fra
Onésimo Sánchez/honesimo:fcb sev esp
Michal Papadopulos:ars lev
Samuele Dalla Bona:che mil nap ita
Alec Chamberlain:che liv ang
Oscar Damiani/giuseppe damiani:juv mil int nap ita
Amos Mariani:juv mil nap ita
Franco Bontadini:mil int ita
Giuseppe Peruchetti:juv int ita
Marco Baroni:nap rom ita
Baptiste Guillaume:lil len bor str
Noham Kamara/noham fadjigui kamara:psg ol fra
Manuel Dos Santos/dos santos:om asm str mon fra
Alan Hudson:che ars ang
Alain Moizan:ol asm ste
Fernand Goyvaerts:rma fcb nic
Lucien Cossou:ol asm
Steve Mokone/stephen mokone/stephen madi mokone:om fcb
Yeso Amalfi:om asm nic bre
Amos Cardarelli:int rom ita
Terry Cooke/terence john cooke:mun mci ang
Jean Baeza:ol asm
Stefano Desideri:int rom ita
Ricardo Serna Orozco/ricardo serna:fcb sev esp
Matt Moussilou:om lil ste nic
Ian Ure/john francombe ure:mun ars
Massimo Marazzina:int rom ita
Sebastián Ribas/sebastian rivas/sebastian ribas perotti:asm int str
Charlie Williams/charles albert williams:mci ars tot ang
Herbert Burgess/herbert larry burgess:mun mci ang
Akim Zedadka:lil len
Albert Emon:om ol asm fra
Franck Passi:om asm mon fra
Henri Stambouli:om asm fra
Éric Assadourian:ol lil
Jean-François Hernández:om atm fra
Joaquim Agostinho da Silva/joaquim agostinho/agostinho:psg sev por
John Gidman:mun mci ang
Naim Krieziu/naim kryeziu:nap rom
Dimítrios Eleftherópoulos/dimitris eleftheropoulos:mil rom
Geoff Strong:ars liv ang
Manuel Bueno Cabral/manolin bueno/manolin:rma sev esp
Max Vieri/massimiliano vieri:juv nap ita
Isaac Becerra/isaac becerra alguacil:rma fcb esp
Caio Ribeiro/caio ribeiro decoussau:int nap bre
Félix Correia:mci juv lil sev por
Luis Olaso/luis olaso anabitarte:rma atm esp
Patrick Olsen/patrick haakon olsen:int len
Stewart Houston:mun che
Garth Crooks/garth anthony crooks:mun tot ang
Rohan Ricketts/rohan anthony ricketts:ars tot ang
Gianfranco Zigoni:juv rom ita
François M'Pelé:psg len ren
Edvin Murati/edwin murati:psg lil
Aldo Bet:mil int rom ita
Salvatore Fresi:juv int nap ita
Steinar Nilsen:mil nap
Aldo Cevenini/cevenini i:mil int ita
Luc Borrelli:psg ol fra
Simone Loria/loria:juv rom ita
Jimmy Brain/james brain:ars tot ang
Alfio Fontana:mil rom ita
Luciano Bodini/bodini:juv int ita
Angelo Carbone:mil nap ita
Giorgio Rossano:juv mil ita
Manuel Pazos/manuel pazos gonzalez:rma atm esp
Lamine Sakho:om len ste mon
Jorge González Díaz/yordi:atm sev esp
Wagneau Eloi:asm len
Emanuele Del Vecchio/emanuelle del vecchio/emmanuele del vecchio:mil nap bre
Pierrick Valdivia:ol len
Attila Filkor:mil int
Marco Sala:mil int ita
Jordy Gaspar:ol asm
Georges Hanke/jiri hanke/jiri hanke hiron:fcb len
Bruno Germain:psg om fra
Marcel Dib:om asm bor fra
Giovanni Fanello:mil nap ita
Luis Miguel Ramis:rma sev esp
Pierre Pleimelding:asm lil
Thomas Bradshaw/harry bradshaw/henry thomas bradshaw:liv tot ang
Alessandro Orlando:juv mil ita
Ambrogio Pelagalli:mil rom ita
Beniamino Di Giacomo:int nap ita
José Antonio Salguero García:rma sev esp
Jimmy Bannister/james bannister:mun mci ang
Moreno Ferrario:nap rom ita
Knut Reinhardt:bvb lev
José-Karl Pierre-Fanfan:psg asm len fra
Maurizio Iorio:int rom ita
Johnny Brooks:che tot ang
David Sommeil/david laurent sommeil:om mci ren bor
Tony Hateley/anthony hateley:che liv ang
Sylvain Monsoreau:ol asm ste
Umberto Malvano:juv mil ita
José Padrón/jose padron martin:fcb sev esp
Oumar Dieng:psg lil fra
Tommy Johnson:mci liv ang
Frank Buckley/franklin charles buckley/major frank buckley:mun mci ang
Afonso Moreira:ol lev
Renato Marin/renato bellucci marin:psg rom bre ita
Gastone Bean:mil nap ita
Senah Mango:om asm
Pietro Carmignani:juv nap ita
Marc-Aurèle Caillard:asm lil
Dominique Casagrande:psg sev nan ste fra
Franco Cordova:int rom ita
Mickey Thomas/michael reginald thomas:mun che
Amara Simba:psg asm lil fra
Stéphane Dumont:asm lil
James Debbah/james salinsa debbah:psg ol asm nic
David Faupala:mci len fra
William Prunier:om mun nap bor mon fra
Luis García Tevenet/luis tevenet:atm sev esp
Franck Gava:psg ol asm ren fra
Roberto Vieri:juv rom ita
Bobby Beale/robert beale/robert hughes beale:mun ars ang
Sam Raybould/samuel francis raybould:ars liv ang
Amato Ciciretti:nap rom ita
Pepillo II/jose garcia castro/pepillo:rma sev esp
Bruno Rodriguez:psg asm len str fra
Gaëtan Huard:om len bor fra
Antonio Gómez Pérez:rma sev esp
Julián Ruete/julian ruete muniesa:rma atm esp
Jacky Novi/jacques novi:psg om str fra
Giorgio Frezzolini:mil int ita
Giorgio Venturin:atm nap ita
Humberto Jorge Rosa/humberto rosa:juv nap arg
Joaquín Navarro Perona:rma fcb esp
Vincenzo Camilleri:che juv ita
Sergio Santarini:int rom ita
Benjamin Howard Baker:che liv ang
René Bihel:om lil str fra
Jules Bigot:om lil ste fra
William Bianda:len rom fra
Juan Francisco Rodríguez Herrera/juanito rodriguez:atm sev esp
Fausto Pari:int nap ita
Dave Bacuzzi:mci ars ang
Sid Castle:che tot ang
José Luis Pérez-Paya:rma atm esp
Enzo Menegotti:mil rom ita
Luigi Ferrero:juv int ita
Giacomo Neri:juv int ita
Cyrille Pouget/cyril pouget:psg om ste fra
Nicolae Simatoc:fcb int
Vic Groves/victor george groves:ars tot ang
Bernard Pardo:psg om lil ste bor fra
Manuel Vidal/manuel vidal hermosa:fcb atm esp
Willie Young:ars tot
Nicolas Plestan:asm lil
Raffaele Ametrano:juv nap ita
Paul Stewart:mci liv tot ang
Stefano Torrisi:om atm ita
Stanis Idumbo/stanis idumbo muzambo:asm sev
Marcello Mihalich/marcello mihalic:juv int nap ita
Gianluca Festa:int rom ita
Dan Ekner:om atm
Giorgio Morini:mil int rom ita
Pedro González Martínez:atm sev esp
Jaguare de Besveconne Vasconcellos/jaguare:om fcb bre
Axel Tape/axel tape kobrissa:psg lev fra
Elia Legati:asm mil ita
Mathys Detourbet:asm mci fra
Sébastien Hamel:om asm len fra
Fabien Laurenti:om len fra
Luigi Brunella:juv rom ita
Carlo Buscaglia:juv nap ita
George Hunter/george charles hunter:mun che ang
Helge Bronée/helge christian bronee:juv rom
Jonathan Carril Regueiro/jonathan carril:fcb atm esp
Marco Ramos:asm len
Jean-Jacques N'Domba/jacques ndomba:om ol
Alberto Fontana:int nap ita
Aristide Coscia:juv int rom ita
Oliviero Vojak/oliver vojak/vojak ii:juv nap ita
Erik Kuld Jensen/erik jensen:om ol lil
John Harris/gentleman john:che tot
Germán Pacheco:atm mil arg
Fabrice Moreau:psg om
Albert Vannucci/albert vanucci:om asm fra
Alberto Piccinini:juv mil rom ita
Alexander Young/alex young:mci tot
Angelo Hugues:ol asm
Fernando Argila:fcb atm esp
Yoan Severin:ol juv fra
Thomas Ephestion:om len
Fabrice Poullain:psg asm nan nic fra
Sebastián Fleitas:rma sev
Helmut Winklhofer:bay lev all
Keith Weller:che tot ang
Arturo Di Napoli:int nap ita
Alfredo Santaelena:atm sev esp
Phil Chisnall/john philip chisnall:mun liv ang
Pierre Dréossi:psg lil nic fra
Tom Miller/thomas miller:mun liv
Severino Lojodice/severino loiodice:juv rom ita
Giampiero Maini/gianpiero maini:mil rom ita
Ted MacDougall/edward john macdougall:mun liv
Bruno Mazza:mil int ita
Gabriel Moya/gabriel moya sanz:atm sev esp
Luciano Marangon:juv int nap rom ita
Alois Reinhardt:bay lev all
Tommy Baldwin/thomas baldwin:mun che ars ang
Freddie Cox:ars tot ang
Ali Bouafia/mouche bouafia:om ol str
Anselmo Robbiati:int nap ita
Félix Pérez Marcos/felix perez:rma atm esp
Leroy Abanda Mfomo:asm mil fra
Alexandre Licata:asm lil
Loïck Landre:psg len fra
Manuel Ruiz Sosa:atm sev esp
Graham Roberts:che tot ang
Wyn Davies/ronald wyn davies:mun mci
Massimo Agostini:mil nap rom ita
Jim Furnell/james furnell:ars liv ang
Fred Hopkin/frederick hopkin:mun liv tot ang
Domenico Penzo:juv nap rom ita
Jude Soonsup-Bell/jude jacob soonup:che tot
Pierluigi Orlandini:mil int ita
Cyril Rool:om asm len nic bor fra
Roger Boli/roger zokou boli:lil len
Erminio Favalli:juv int ita
Félix de los Heros:fcb sev esp
Lorenzo Bettini:int rom ita
Félix Lacuesta:ol asm lil ste bor str
Enrico Boniforti/boniforti ii:juv mil ita
George Albinson:mun mci ang
Vinny Samways/vincent vinny samways/vincent samways:tot sev ang
Domenico Caso/mimmo caso:int nap ita
Didier Christophe:asm lil ren
Louis Floch:psg asm ren fra
Antonio Oviedo:atm sev esp
Zoran Njeguš:atm sev
Toni Moral:rma fcb esp
Harold Halse:mun che ang
Tommy Lucas/thomas lucas:mun liv ang
Tom Chorlton:mun liv ang
Aredio Gimona:juv mil ita
Arnaud Dos Santos:asm lil bor
Bernard Guignedoux:psg asm fra
Billy Blyth/william naismith blyth/william naismyth blyth:mci ars
François Ludo:asm len
Georges Dard:om sev fra
Jean-Pierre Destrumelle/destrumelle:psg om fra
Jean-Pierre Dogliani/pierre dogliani:psg om asm fra
Lamberto Leonardi:juv rom ita
Omar da Fonseca:psg asm arg
Raúl Conti/raoul conti:asm juv arg
Joe Cassidy/joseph cassidy:mun mci
Romain Sartre/romain jacques sartre:ol len
Amador Lorenzo:rma fcb esp
Tony Marchi/anthony marchi:tot juv ang
Enzo Gambaro:mil nap ita
Giuseppe Rizzi:mil int ita
Gonzalo Díaz Beitia/gonzalo beitia:fcb atm esp
Narciso Soldan:mil int ita
Pierluigi Ronzon/pier luigi ronzon:mil nap ita
Pietro Grosso:mil rom ita
Sergio Pellizzaro:int rom ita
Vito D'Amato:int rom ita
Simone Andrea Ganz/simone ganz:juv mil ita
Gaëtan Robail:psg len fra
Danny Granville/daniel granville/daniel patrick granville:mci che ang
Emilio Guerra/jose emilio guerra:fcb atm esp
Henry Boyd:mun ars
Juan José Enríquez/juanjo/juanjo enriquez:fcb atm esp
Monchín Triana:rma atm esp
Julián Rubio/julian rubio sanchez:fcb sev esp
José Juan Luque:atm sev esp
Cesare Valinasso:juv rom ita
Savino Bellini:juv mil int ita
Nigel Spackman/nigel james spackman:che liv ang
Cosme Vázquez:rma atm esp
Mino/mino serrano/bernardino serrano mori:rma sev esp
Caesar Jenkyns:mun ars
Vinicio Verza:juv mil ita
Mirko Conte/mirco conte:int nap ita
Mario Barluzzi/dario barluzzi:mil int ita
Giacomo Faticanti:juv rom ita
Marco De Marchi:juv rom ita
Jon Macken:mun mci
Enrico Candiani/enrico aldo candiani:juv mil int ita
David Speedie/david robert speedie:che liv
Oliver Jürgens:int rom
Julio Díaz:atm sev esp
Eduardo Ordoñez:rma atm
Tibor Szalay/tibor szalay csikos:fcb sev
Gustavo Carrer:mil int ita
Juan Carlos Gómez Díaz:atm sev esp
Paolo Viganò:juv rom ita
James McNaught/james rankin mcnaught:mun tot
Éric Cubilier:psg asm len nan nic fra
Patrick Colleter:psg om bor mon fra
Bill Berry/william berry/william alexander berry:mun tot ang
Alf Hanson:che liv ang
André Nagy/andrej prean nagy/andras nagy/andrej nagy:om bay str
Bernard Gardon:asm lil nan ste
Bernard Lefèvre:om lil ste fra
Joaquín Parra:rma atm esp
Fred Pagnam:ars liv ang
Christophe Delmotte:ol len
Eric Westwood:mci che ang
Ernesto Tomasi:juv rom nic ita
Frédéric Meyrieu:om len bor fra
Steffen Karl:mci bvb all
Jean-Pierre Bade:om len nan bor str fra
Marco Zamboni:juv int nap ita
Patrick Delamontagne:om asm ren fra
Yves Chauveau:ol asm
Žarko Olarević/olarevic:om lil
Egidio Morbello:int rom ita
Dominique Rustichelli:om lil nic str fra
Francesco Soldera/soldera i:mil int ita
Giuseppe Massa:int nap ita
Mark Falco:che tot ang
Massimo Silva:mil int ita
Maurizio Turone:mil rom ita
Mirko Taccola:int nap ita
Armando Tre Re:nap rom ita
Percy Humphreys:che tot ang
Frank Barrett/francis barrett:mun mci
Stefano Gori:juv mil ita
Thomas Reid/thomas joseph reid:mun liv
Antonio León Amador/leoncito:rma sev esp
Di Jones/david jones:mun mci
George Hunt:ars tot ang
Gordon Davies/gordon john davies:mci che
Jimmy Broad/james broad/james board:mun mci ang
Juan de Cárcer:rma atm esp
Yannick Quesnel:om asm bor fra
José María Quevedo:atm sev esp
Mike Pinner/michael john pinner:mun che ars ang
Jack Kirwan/john kirwan:che tot
Laurent Charvet/laurent jean charvet:mci che fra
Tony Coton/anthony philip coton:mun mci ang
Jürgen Schütz:bvb rom all
Jürgen Wegmann:bay bvb all
Mario Astorri/astorri:juv nap ita
Sébastien Chabbert:asm len
Tom Robertson/thomas robertson:mun liv
Jimmy Sharp/james sharp:che ars
Carlo Petrini:mil rom ita
Domenico Maggiora:juv rom ita
Fausto Landini:juv rom ita
José María Martín Rodríguez/jose maria martin:fcb atm esp
Gianangelo Barzan/gian angelo barzan:mil rom ita
Giovanni Bia:int nap ste ita
Antonio Blasevich/ante toni blazevic/ante blazevic:int nap ita
Renato Bodini/bodini ii:mil rom ita
Friedrich Kominek/fritz kominek:om len str
Giorgio Braglia:mil nap rom ita
Andrew Swann:ars tot
Giorgio Mariani:int nap ita
Frank Mann/frank drury mann:mun mci ang
Celestino Celio:mil int rom ita
Philippe Brunel:om lil len fra
Jimmy Algerino:psg asm fra
Bill Julian/john william julian:ars tot ang
Frank Knowles:mun mci ang
Alan Harper:mci liv ang
Alioune Touré:psg mci nan fra
Antonio Tempestilli:int rom ita
Armando Diena/diena ii:juv int ita
Colin Viljoen:mci che ang
Dagui Bakari/dagui orphie bakari:lil len
Davide Dionigi:mil nap ita
Didier Santini:om lil fra
Gastone Prendato:juv rom ita
Giuliano Musiello:juv rom ita
Giuseppe Torriani:juv mil ita
Jean Deloffre:psg len nic fra
John Hunter/sailor hunter:ars liv
Nicolas Laspalles:psg len nan fra
Raoul Noguès/raul nogues:om asm lil ste nic arg
Jimmy Turnbull:mun che
Sarr Boubacar/saar boubacar:psg om
Sauveur Rodriguez:om ol mon fra
Ivo Šuprina:ol nap str
Antonio Ferrara/antonio francisco ferrara/ferrara ii:int nap arg
Fausto Pizzi:int nap ita
Franco Zaglio:int rom ita
Giovanni Vincenzi:int nap ita
Juan José Estella/juan estella salas:fcb sev esp
Massimo Orlando:juv mil ita
Mauro Milanese:int nap ita
Paddy Sloan:mun ars mil
Roberto Policano:nap rom ita
Walter De Vecchi:mil nap ita
George Livingstone:mun mci liv
James McBride:mci liv
Alex Steel/alexander steel:fcb mci tot
Barney Daniels:mun mci ang
Bill Ridding/william ridding:mun mci ang
Billy Brawn:che tot ang
Chris McGrath:mun tot
Harry Storer, Sr./harry storer:ars liv ang
Enrique Morán:fcb atm esp
Javier Barroso:rma atm esp
Jackie Sheldon/john sheldon:mun liv ang
Laurie Brown/laurence brown:ars tot ang
Mario Bo:juv int ita
Mickey Hamill/michael hamill:mun mci
Micky Hazard/michael hazard:che tot ang
Enrico Alberto/henri alberto:ol asm
Stan Crowther/stanley crowther:mun che ang
Tommy Caton:mci ars ang
Ali Lukunku/maboula ali lukunku/mabula lukunku:asm lil
Stéphane Pichot:psg lil str fra
Roberto Antonelli:mil rom ita
Jimmy Robertson/james gillen robertson:ars tot
Jimmy Bullock/james bullock:mun mci ang
Joseph Dayo Oshadogan/joseph oshadogan:asm rom ita
Cinzio Scagliotti:juv mil ita
Pablo Olmedo:rma atm esp
Celso Battaia:mil int ita
Oreste Benatti:nap rom ita
Serge Blanc:om ol mon fra
Simone Boldini:mil nap ita
Angelo Bollano/angelo bollano bisio:om mil ita
Giovanni Bolzoni:mil int ita
Pietro Bronzini:mil int ita
Nazzareno Canuti:mil int ita
Luigi Forlano:juv mil ita
Sid Jones/sidney jones:mun ars ang
Arthur Elliott:ars tot ang
Odoacre Chierico:int rom ita
Claude Peretti:om asm fra
Cristian Daminuță/christian daminuta/cristian alexandru daminuta:mil int
Jack Diment:juv mil
Elpidio Coppa:mil int ren ita
Miguel Gual Agustina:fcb sev esp
Dražen Brnčić:mil int
Jean-Marie Aubry:asm lil str
William Charles Lambe:fcb ars ang
Jimmy Armstrong/james william armstrong:che tot ang
Frédéric Brando:om asm fra
Guido Gianfardoni:juv int ita
Jean-Louis Leonetti:psg om nic bor fra
Kelly Berville/kelly mathurin berville:ol len nic
Lilian Martin:om asm fra
Luca Mondini:int nap ita
Maik Walter/marius walter:asm lil
Michel Lafranceschina:lil len
Miladin Bečanović:om lil
Daniele Daino:mil nap ita
Thadée Polak:ol len
William Jordan/johnny jordan/john william jordan/william john jordan:tot juv ang
Astutillo Malgioglio:int rom ita
Carmine Gautieri:nap rom ita
Colin Lee:che tot ang
Francesco Vincenzi:mil rom ita
Giancarlo Pasinato/gian carlo pasinato:mil int ita
Giorgio Lucenti:nap rom ita
Ivano Trotta:juv nap ita
Joe Bacuzzi:mci che ars ang
Mariano Tansini:mil nap ita
Mario Da Pozzo:int nap ita
Mario Renosto/renosto ii:mil rom ita
Massimo Tarantino:int nap ita
Mauro Gatti:int nap ita
Nicola Zanini:juv nap ita
Paolo Sirena:int rom ita
Paolo Todeschini:mil nap ita
Petar Manola:ol nap
Renato De Manzano:mil int ita
Sergio Marchi:mil int ita
Sergio Morin:int nap ita
Steve Walford/stephen joseph walford:ars tot ang
Walter Pontel:int nap ita
Jeffrey Hoogervorst:rma fcb ned
Abe Hartley:ars liv
Alf Bellis/alfred bellis:mun mci
Bert Badger:ars tot ang
Bill Dale/william dale:mun mci ang
Bob Turnbull/robert hamilton turnbull:che ars
Charles Ambler/charles james ambler:ars tot ang
Charlie Satterthwaite:ars liv ang
David Nelson:ars tot
Colin Pates/colin george pates:che ars ang
José Carlos Castillo García-Tudela:fcb atm esp
Gerry Baker/gerard austin baker:mci che
Herbert Broomfield:mun mci ang
Terry Gibson:mun tot ang
Jean Romaric Kevin Koffi/kevin koffi:nap rom
Jimmy Carter:ars liv ang
John Moody:mun ars ang
José María Cabo Puig:rma atm esp
Nikola Simić:om ol asm nic
Miguel Ángel Pérez/miguel perez:asm rma esp arg
Neil Heaney:mci ars ang
Neil McBain:mun liv
Peter Kyle:ars liv tot
Ramón de Mendizábal:rma atm esp
Augustus Beeby/augustus richard beeby:mci liv ang
Thomas McNulty:mun liv ang
William Campbell/william cecil campbell:mun ars
William Hunter:mun liv ang
Bobby Mimms/robert andrew mimms:mci tot ang
Francesco Baldini:juv nap rom ita
Burkhard Segler:bay bvb lev all
Billy Walsh/william walsh:mun mci
Luca Ceccarelli:mil int ita
David Black/david gibson black:ars tot
Joe Clare/joseph clare:mci ars ang
Lucas Lavallée:psg lil ste fra
Farid Alfa-Ruprecht:mci lev all
Giorgio Bernardin:int rom ita
Piero Betello:nap rom ita
Jonatan Binotto/jonathan binotto:juv int ita
Giacomo Blason:nap rom ita
Aquilino Bonfanti:mil int ita
Mariano Arini:nap rom ita
Alfonso Albéniz/alfonso albeniz jordana:rma fcb esp
James Blair:mci ars
Ted Savage/robert edward savage:mun liv ang
Julio Munlloch:om fcb esp
Luigi Consonni:juv nap ita
Nicola Corrent:mil nap ita
Max Seeburg:che tot all
Roger Vandooren:om asm lil fra
Tommy Farrell/thomas farrell:mci ars ang
Lino Grava:mil int ita
Enrique Normand/enrique normand faurie:rma fcb esp
Gennaro Acampora:int nap ita
Christophe Pignol:asm lil nan ste
Daniel Bernard:psg asm ren fra
Egidio Micheloni:juv mil ita
François Lemasson:psg om ol ste mon fra
Fred Howe:mci liv ang
Gilbert Bonvin:ol len nic
Henri Zambelli:om ol ren nic fra
Jean-Manuel Thétis:om sev mon fra
Jean Belver:om ol nic fra
Jean Palluch/jan palluch/jean paluch:om ol asm fra
Johnny Ecker:om lil fra
Julien Stopyra:om asm fra
Nicolas Bonnal:asm lil
Pascal Fugier:om ol ren mon fra
Pascal Zaremba:psg len fra
Nicolas Raynier:asm lil
Roger Carré:lil len
Serge Roy:om asm nic fra
Stéphane Pédron:psg len ste fra
Umberto Menti:juv mil nap ita
William N'Jo Léa:psg len fra
Éric Decroix:om lil nan mon fra
Achille Fraschini:int nap ita
Aleksandar Aranđelović:atm mil rom
Alessandro Savelli:mil int ita
Carlo Villa:mil int ita
Egidio Turchi:int nap ita
Gianluca Francesconi:juv nap ita
Giannantonio Sperotto:nap rom ita
Jim McCalliog:mun che
Mattia Graffiedi:mil nap ita
Michele De Nadai:mil rom ita
Natale Masera:int nap ita
Nello Di Costanzo:mil nap ita
Nicola Ferrara/ferrara i/nicola guillermo ferrara/nicolas guillermo ferrara:int nap arg
Paolo Jacobini:nap rom ita
Raffaele Longo:nap rom ita
Roberto Scarnecchia:mil nap rom ita
Salvatore Ferraro:mil int ita
Stefano Lombardi/stephano lombardi:mil int nap ita
Umberto Guarnieri:mil int ita
Harry Rowley:mun mci ang
Alessandro Livi:mil int ita
Alf Edge/alfred edge:mun mci ang
Allan Young/allan robert young:che ars ang
Bert Sproston:mci tot ang
Bill Gorman:mun liv
Billy Felton/william felton:mci tot ang
Clive Wilson/euclid aklana wilson:mci che tot ang
Gianluca Luppi/gian luca luppi:juv nap ita
David Jenkins/david john jenkins:ars tot ang
Filippo Mancini:mci int ita
Fred Williams/frederick williams:mun mci ang
Graham Moore:mun che
Rafael de Diego:rma sev esp
Jack Fitchett/john fitchett:mun mci ang
Joe Bradshaw:che ars ang
Joe Brough/joseph brough:liv tot ang
John Ryan:mci ars ang
Kevin Stead:ars tot ang
Mark Seagraves:mci liv ang
Pat Finnerhan/patrick finnerhan:mci liv ang
Peter Bodak/peter john bodak:mun mci ang
Ralph Gaudie:mun ars ang
Stephen Pears:mun liv ang
Ted Birnie/edward lawson birnie:che tot ang
Dante Di Benedetti:nap rom ita
Gian Piero Ghio:int nap ita
Ferdinand Bruhin:om ol
Thomas Fitchie/thomas tindal fitchie:ars tot
Tom Stanton/thomas stanton:ars liv
Tom Wilcox:mun ars ang
Tommy Meehan:mun che ang
William Dickson/bill dickson/billy dickson:che ars
Chahreddine Boukholda/chano boukholda:asm lil
Domenico Fontana:mil nap ita
Alfredo Mazzoni:int rom ita
Antonio Bacchetti:int nap ita
Giancarlo Bacci/gian carlo bacci:mil rom ita
Dario Baccin:juv nap ita
Julio Bavastro:mil int ita
Ernie Goldthorpe/ernest holroyde goldthorpe:mun tot ang
Francisco Moraleda:rma atm esp
Harold Voyer:psg len
Giorgio Barbolini:int rom ita
Cesare Benedetti:om rom ita
Francis Hédoire:psg len fra
Patrice Marquet/patrick marquet:psg len bor fra
Helmut Schmidt/h schmidt/schmidt helmut:bay bvb all
Santos Bedoya/santos bedoya lopez:rma sev esp
Sauro Catellani:int nap ita
Carlo Cevenini/cevenini v:mil int ita
Ramón de Pablo Marañón/ramon maranon:fcb atm esp
Davide Cordone:mil int ita
Victoriano de Santos:fcb atm esp
Luciano Lizárraga Goenaga:rma fcb esp
Bernard Héréson:psg len fra
Pascal Havet:psg ol fra
Camillo Fenili/camillo fenilli:juv nap ita
Carlo Payer:juv int ita
Claude Robin:ol lil
Gérard Lanthier:psg ol ren fra
Jean-Claude Nadon:ol lil len
Jean-Marc Martinez:om ol fra
José Arana Goróstegui/jesus jose arana:fcb atm bor esp
Marcel Defalco/marcel de falco:psg om fra
Marcel Nowak:ol asm
Pascal Rousseau:om lil ren fra
Philippe Chanlot:om lil fra
Pires Constantino:om ol bre
Thierry Rabat:psg lil len fra
William Devlin:om liv
Adelio Moro:mil int ita
Adelmo Prenna:nap rom ita
Angelo Spanio:nap rom ita
Antonio Criscimanni:nap rom ita
Carlo Alberto Quario/carlo quario:int nap ita
Eduardo Endériz:fcb sev esp
Emilio Gattoronchieri:mil int ita
Enzo Matteucci:int rom ita
Fabio Di Sauro:mil int ita
Gabriele Grossi:nap rom ita
Giuseppe Incocciati:mil nap ita
Jone Spartano/ione spartano:nap rom ita
Marco Quadrini:nap rom ita
Oliviero Mascheroni/oliver mascheroni:mil int rom ita
Pietro Rebuzzi:mil int ita
Umberto Visentin/visentin iii:int nap ita
Vittorio Dagianti:nap rom ita
Luigi Liguori:lil nap
Abraham Foxall:ars liv ang
Adam Carson:mun mci liv
Maximiliano Cantera:rma fcb
Andrew McCowie:ars liv
Andy Hill/andrew rowland hill:mun mci ang
Bill Cartwright/william cartwright:che tot ang
Billy Minter/william james minter:ars tot ang
Chris Jones/christopher jones/christopher harry jones:mci tot ang
Daniel Hurst/dan hurst:mun mci ang
David Hannah:ars liv
George Hicks/george wolstenholme hicks:mun mci ang
Giuseppe Ticli:mil int ita
Guy Ipoua:atm sev
Harry Wilding:che tot ang
Liam Jacob:mun liv
Horace Blew/horace elford blew:mun mci
Manuel Fernández Valderrama/manuel valderrama:rma atm esp
Ramón de Cárdenas:rma atm esp
Jack Hall/john hall:mun tot ang
Jack Quinn:mun mci
James Buchan:mci ars
James Cairns:mun mci ang
Jason Cundy/jason victor cundy:che tot ang
Jimmy Whitehouse:mun mci ang
John Christie:mun mci
Keivan Zarineh:juv rom ita
Len Langford/leonard langford:mun mci ang
Raouf Mroivili:om asm
Marco Bonura:mil int ita
Neil McNab:mci tot
Ronny Toma/ronny diuk toma:mil int ita
Dinu Sânmărtean:rma mci bay
Stanley Briggs:ars tot ang
José María Sansinenea:rma atm esp
Paul-Ferdinand Heidkamp/ferdinand heidkamp:bvb lil
Luigi Boccolini:int nap ita
Mario Bonivento:juv nap ita
Guglielmo Borgo:juv mil ita
Mario Cevenini/cevenini ii:mil int ita
Frank Pearson:mci che ang
Billy Sperrin:che tot ang
Régis Roch:om asm fra
Jacques Rémond:psg asm fra
Ángel Oliveros/angel oliveros jimenez:fcb sev esp
Adolfo Bracero Garcia:rma sev esp
Arseni Comamala López-Del Pan/arsenio comamala:rma fcb esp
Norman Wood/norman arthur wood:che tot ang
Paddy McGuire/patrick mcguire:mun mci ang
George Lake/george andrew lake:mci che ang
Ernesto Boglietti/boglietti i:juv int arg
Claude Lowitz:psg om nan mon fra
Dick Foss:che tot ang
George Payne/george clark payne:ars tot ang
Pablo Lemmel Malo de Molina:rma atm esp
Arménak Erévanian/armenach erevanian/arnienak erevanian:om len fra
Luis Miranda Junco:rma fcb esp
Jacky Planchard:psg lil fra
Bernard Bureau:psg lil fra
Christian Zajaczkowski:psg len ren fra
Dominique Leclercq/dominique leclecq:psg lil len nan fra
Guy Hatchi:om ol fra
Henri Lewandowicz:ol lil
Luigi Milano:nap rom ita
Michel Habera/michal habera:ol asm
Michel N'Gom:psg om fra
Nebojša Zlatarić:om len ren
Roland Clauws:lil len
Éric Péan:ol lil bor
Alessandro Vitali:mil nap ita
Dino Panzanato:int nap ita
Italo Zamberletti:asm int ren ita
Luciano Sola:mil nap ita
Luis Soto Valverde:fcb sev esp
Ugo Rietmann:mil int ita
Vicente Morera Amigo:fcb sev esp
Andrea Briotti:nap rom ita
Bert Read/read:mun mci ang
Bill White/william bill white/william white:ars liv
Bob Milarvie/robert milarvie:mun mci
Buchanan Sharp:che tot
Charlie Hewitt:liv tot ang
Colin Waldron:mun che ang
Foster Hedley:mci tot ang
George Travers/james edward travers:mun tot ang
Harry Erentz:mun tot
José García-Nieto Romero/jose garcia nieto/nieto:fcb atm esp
Marco Varaldi:mil int ita
Matteo Deinite:mil int ita
Paul Arnold Walty:juv mil
Paolo Ginestra:mil int ita
Sandy MacFarlane:che ars
Giulio Rossi:juv mil ita
Sid Tickridge/sidney tickridge:che tot ang
Tom Forman/thomas forman:mci tot ang
Tommy Gipps/thomas savill gipps:mun tot ang
Wilf Woodcock:mun mci ang
William Smith:mun mci ang
William Tait:mun mci
David Linde:fcb sev esp
Edoardo Artistico:nap rom ita
Claudio Bandoni:int nap ita
Ramoní:fcb sev esp
Eric Gemmell:mun mci ang
Victor Da Silva:asm lil
Antonio De Miguel:rma atm esp
Cándido Martínez:rma atm esp
Lycurgus Burrows:ars tot ang
Ramoní (1946)/ramoni/ramon diaz cruz:fcb sev esp
Darío de Arana:rma atm esp
Joseph Moreira:om len fra
Francisco Pérez de Guzmán:rma sev esp
Hubert Graczyk:mun ars ang
José María Benguria:rma atm esp
Juan Pablo Barrero:rma sev esp
Orlando Bocchi:mil int
Agostino Gamba:juv nap ita
Giovanni Busoni:int nap ita
Mario Bussich:int rom ita
Renato Cappellini (1914)/renato cappellini:nap rom ita
Peter Proudfoot:mun che
Hugh Morgan:mun mci
Cesare Cevenini/cevenini iv:mil int ita
Olivier Roussey:om ol ste fra
Fernando Ferrús:rma fcb esp
Miguel Ángel Valcárcel:fcb atm esp
Aidan McQueen:om juv
Alphonse Cassar:om lil fra
André Perrin:ol lil
Antonio Payer:juv int ita
Miguel Ángel Lamata Bravo:atm sev esp
Christian Delachet:om asm bor fra
Corrado Gariglio/gariglio ii:juv nap ita
Daniel Viaene:om lil fra
Fernand Devlaminck:ol lil
Frédéric Zago:ol asm
Georges Duffuler:lil len
Georges Prost:ol asm
Hans Mayer Heuberger:juv mil all
Jean-Jacques Kretzschmar/jean jacques kretschmar:asm lil
Jean-Marc Valadier:ol asm mon
Jean-Pierre Orts:ol lil mon
José Pastinelli:om lil fra
Lucien Farmanian:om ol mon fra
Luigi Pirovano:juv mil
Mario Nocentini:om asm mon fra
Oscar Frey:om juv
Pierre Angel:om lil nic str fra
René Bocchi:ol lil nic
Robert Germain:asm lil nic
Roberto Luis La Paz/roberto la paz/luis la paz:om asm nap mon
Zbigniew Misiaszek:om ol lil str fra
Cristiano Scapolo:int nap rom ita
Eugenio Negri:mil int ita
Matteo Villa:mil nap ita
Domenico Gariglio/pietro gariglio/gariglio i:juv nap ita
Vincenzo Occhetta:juv mil ita
Andie Newton:mun mci ang
Bill Whittaker:che liv
David Copeland:che tot
Edmund Hottor/edmund etse hottor:mil int
Henry Race:mci liv ang
Jack Chaplin/john fowler chaplin/jonathan fowler chaplin:mci tot
James Saunders:mun che ang
Joe Spottiswood/joseph dominic spottiswood:mci che ang
Tommy Harmer:che tot ang
Tommy Hynds/thomas hynds:mci ars
William Douglas:mun mci
Angelo Balbiani:juv int ita
Mario Bandirali:juv mil ita
William Whitton:che tot ang
Luigi Binda:mil int ita
Habeeb Ogunneye:mun ars ang
Ricardo Uribarri:rma atm esp
Francisco Campos:rma sev esp
Simon Flak:asm len
Rafael Suárez:rma atm esp
Helmut Nerlinger:bay bvb all
Bruno Berra:mil nap ita
Theodor Rieländer:bvb lev
Filippo Citterio:mil nap ita
Ulderico Meanti:mil nap ita
Luigi Giunta:juv mil ita
Wolfgang Vöge:bvb lev
Santiago Losada Amor:rma atm esp
Dionisio Collavini:int nap ita
Pietro Valenzano:int nap ita
Henri Braizat:om lil ste fra
Joseph Piatek:ol lil
Thorsten Wörsdörfer/thorsten woersdoerfer:bay lev all
Albert Domenech:om ol fra
Alfred Leonard Caiels:om tot
Anthony Garcia/tony garcia:asm lil ste
Antoine Keller:om asm fra
Tom Pratt/thomas peet pratt:ars tot ang
Claude Petyt:asm lil bor
Francis Magny:asm lil nan
Guy Campiglia:asm lil
Jacques Casolari:om lil nic mon fra
Jean-Claude Chemier:ol lil mon
Jean-Pierre Knayer:om ol lil fra
Jean-Pierre Mottet:lil len
Jérôme Lorant:psg om fra
Michel Albaladéjo:om lil nan fra
Orlando Gauthier:om lil arg
Philippe Piette:om lil fra
Robert Meuris:asm lil
Roger Ricort:asm lil nic
Roger Tivoli:om lil str fra
Rolland Ehrhardt/roland ehrardt/roland ehrhardt:om lil fra
Éric Benoit:om asm ren fra
Antonio Da Sacco:mil int ita
Arnaldo Woelkel:mil int
Brenno Fontanesi:mil nap ita
Carlo Hopf:mil int
Ernani D'Alconzo:int nap ita
Gianni Marco Sansonetti/gianni sansonetti/marco sansonetti:int nap ita
Giorgio Granata:mil nap ita
Giuseppe Gaggiotti:int nap ita
Guglielmo Gajani/guglielmo gaiani:mil int ita
Luciano Monticolo:mil nap ita
Luigi Ganelli:mil nap ita
Luigi Rosellini:mil nap ita
Pacifico Cuman:int nap ita
Rocco Ranelli:mil nap ita
Romano Penzo:mil int ita
Rubens Pasino:juv nap ita
Sergio Tenente:mil rom ita
Tiziano Manfrin:mil int ita
Georges Taberner:ol asm
Herbert Rothwell:mun mci ang
Eversley Mansfield:mun mci ang
Frank Dyer/francis dyer:mci ars
Norman Smith:che tot ang
Jimmy Caldwell:ars tot
Renzo Aldi:int nap ita
Ermanno Alloni:int rom ita
Joe Moffatt/joseph moffatt:mci tot
Fred Milnes/frederick houghton milnes:mun tot ang
Shu'aib Kabir/duniya ba hutu:fcb bay
Sunday Olayemi:che liv
Ibrahim Oreagba/special k:che nap
Isaac Olusola Akindutire:che nap
Mauricio Pochettino/poch/pochettino:psg bor arg
Désiré Doué/doue desire:psg ren fra
Roger Milla/albert roger miller/roger miller:asm ste mon
Steve Mandanda/steve mandanda mpidi:om ren fra
Breel Embolo/breel donald embolo:asm ren
Vahid Halilhodžić/vahid halilodzic:psg nan
Emiliano Sala/emiliano raul sala:nan bor
Piotr Świerczewski/piotr jaroslaw swierczewski:om ste
Jaroslav Plašil:asm bor
Pauleta/pedro pauleta/aigle des acores:psg bor por
Morgan Schneiderlin:mun nic str fra
Mbaye Niang/mbaye babacar niang/mbaye hamady niang:mil ren bor mon
Ismaïla Sarr:om ren
Kevin Mirallas:lil ste
Wahbi Khazri:ren ste bor mon
Karl Toko-Ekambi:ol ren
Christian Corrêa Dionisio/christian/correa dionisio christian:psg bor bre
Younès Belhanda:nic mon
Nayef Aguerd:om ren
Alain Giresse/alain jean giresse:om bor fra
Lucien Laurent:ren str
Gérald Passi:asm ste mon
Stéphane Sessègnon/sessegnon:psg mon
Anthony Lopes/anthony lopes maresca/attaquant:ol nan
Gelson Fernandes/gelson tavares fernandes:mci ren ste
Musa Al-Taamari:ren mon
Rio Mavuba/rio antonio mavuba/oikjk:lil bor
Bernard Lacombe:ol ste bor
Klaus Allofs:om bor all
Cédric Carrasso:om bor fra
Carlos Bocanegra/carlos manuel bocanegra:ren ste
Aimé Jacquet/aime etienne jacquet:ol ste
Moussa Sow:lil ren
John Utaka/john chukwudi utaka:len ren mon
Ramy Bensebaïni:bvb ren mon
Bora Milutinović/velibor milutinovic:asm nic
Raïs M'Bolhi/maliwa/adi rais mbolhi/mbolhi/ouahab rais mbolhi/rais mbohli/waheb mbolhi rais:om ren
Benoît Costil:lil ren bor
Marius Trésor/marius paul tresor:om bor fra
Youssouf Sabaly:psg nan bor
Léo Dubois:ol nan
John Mensah:ol ren
Guillaume Hoarau:psg bor fra
Stéphane Ruffier:asm ste
Ludovic Obraniak:lil bor
Amine Harit:om nan
Saïd Benrahma/mohammed said benrahma:ol nic
François Clerc/francois jacques clerc:ol ste nic
Benoît Trémoulinas/tremoulinas:sev ste bor
Bakary Koné/bakary kone 2:ol str
Carlos Bianchi:psg str arg
Alassane Pléa/alassane alexandre plea:ol nic
Jean Seri/jean michael ser/jean michael seri:nic bor
Robin Risser/robin risser birckel:len str
Przemysław Frankowski:len ren
Yann M'Vila/yann gerard mvila:int ren ste fra
Roger Lemerre/roger lemerre desprez:len nan
Marek Heinz:nan ste
Habib Beye/habib frederic beye:om str
Jussiê/jussie ferreira vieira:len bor
Landry Nguémo/joel nguemo:ste bor
Dominique Rocheteau/dominique claude rocheteau/rocheteau:psg ste fra
Patrick Battiston/battiston:asm ste bor
Mevlüt Erdinç/melvut erding/mevlut erding:psg ren ste
Hans Hateboer:ol ren
Paul Le Guen:psg nan fra
Ryad Boudebouz:ste mon
Jimmy Briand/jimmy julien briand:ol ren bor
Ermir Lenjani/ermir limon lenjani:ren nan
Mehdi Abeid:len nan
Henri Saivet/henri gregoire saivet:ste bor
Bruno Bellone:asm mon
Ismaël Koné:om ren
Petter Hansson/peter hansson:asm ren
Bakari Koné/baky kone:om nic
Majeed Waris/abdul majeed waris:nan str
Jacques Santini:ste mon
Bruno Metsu:lil nic
Wilson Isidor:asm ren
Jean-Christophe Bahebeck:psg ste fra
Marcelo Antônio Guedes Filho:ol bor
Émerse Faé:nan nic
Guéla Doué/doue guela:lev ren str
Rémy Vercoutre:ol str mon
Karl-Johan Johnsson:bor str
Jonathan Prank/jonathan bamba/jonathan soueni:lil ste
Morgan Sanson/morgan stephane sanson:om nic str mon fra
Foued Kadir:om ren
Youssef Aït Bennasser:asm ste bor
Jeanricner Bellegarde/jean ricner bellegarde:len str
Josuha Guilavogui/josua guilavogui:atm ste bor fra
Siaka Tiéné:psg ste mon
Mamadou Niang/mamadou hamidou niang:om str
Pascal Feindouno/pascal feinduno:asm ste bor
Souleymane Diawara/soulemane diawara:om nic bor
Elderson Uwa Echiejile/uwa elderson echiejile/elderson echiejile/uwa echiejile:asm ren
Emmanuel Rivière/emmanuel jose riviere:asm ste
Pape Thiaw/pape bouna thiaw:ste str
Maryan Wisniewski/maryan wisnieski/marian wisniewski:len ste
Alidu Seidu:ren nic
Tino Kadewere:ol nan
Jean-Pierre Adams:psg nic fra
Ismaël Bangoura:ren nan
Anthony Modeste:bvb ste nic bor
Marcin Bulka:psg nic
Salis Abdul Samed:len nic
Salif Keita/salif keita traore/domingo/la panthere noire:om ste
Dominique Dropsy:bor str
Daniel Sanchez:psg ste nic fra
Yannick Stopyra:ren bor
Giovanni Sio:ren mon
Deiver Machado/deiver machado mena:len nan
Adekanmi Olufadé/adekambi olufade:lil nic
Bănel Nicoliță:nan ste
Ederson/ederson honorato campos:ol nic
Zuriko Davitashvili/zurio davitashvili/suriko dawitaschwili/zurab davitashvili:ste bor
Philippe Bergerôo:lil bor
Jean-Marc Ferreri:om bor fra
Evann Guessand/evan guessand:nan nic
Brandão:om ste fra bre
Corentin Martins:bor str
Almamy Touré:asm bor
Zlatko Vujović:psg nic bor
Yann Karamoh:int bor mon fra
Fabián Monzón/luciano fabian monzon:ol nic
Laurent Robert/pierre laurent robert:psg mon fra
Colin Dagba/colin obasanya dagba:psg str fra
Nathanaël Mbuku:ste mon
Mehdi Zeffane:ol ren
Gérard Janvion:psg ste fra
Souleymane Camara:asm nic mon
Thierry Tusseau:nan bor
Issiaga Sylla/sylla issiaga:len mon
Jordan Amavi/jordan kevin amavi:om nic fra
Andy Delord/andy delort:nan nic mon
Jean-Kévin Duverne:len nan
Sylvain Armand:psg ren nan fra
Dimitri Foulquier/dimitri christophe foulquier:ren str
Marama Vahirua:asm nan nic
Uwe Reinders:ren bor
Antoine Kombouaré/antoine krilone kombouare/kombouare:psg nan fra
Paul-Georges Ntep:ren ste
Albert Rust:asm mon
Christian Lopez:ste mon
Michel Der Zakarian:nan mon
Dominique Colonna:nic mon
Dominique Baratelli:psg nic fra
Kenny Lala/el teletubbie:len str
François Remetter:bor str
Wylan Cyprien:len nan nic
Jean-Philippe Gbamin:len nan
Guillaume Gillet:len nan
Jordan Ferri:ol mon
José Touré:asm nan bor
Onyekachi Apam:ren nic
Bill Tuiloma/bill poni tuiloma:om str
Adil Aouchiche:psg ste
Michel Bibard:psg nan fra
Simon Ngapandouetnbu/simon brady ngapandouetnbu:om mon
Serge Gakpé:asm nan
Juan Simón/juan ernesto simon:asm str
Georges Bereta:om ste fra
Mexer/edson andre sitoe:ren bor
Valentin Rongier:om ren nan fra
Paul Bernardoni:ste bor
Denis Bouanga/denis athanase bouanga:ste str
Ludovic Blas:ren nan
Dalbert Henrique/dalbert:int ren nic bre
Lebo Mothiba/lebogang mothiba:lil str
Arnaud Nordin/arnaud dominique nordin:ren ste mon
François Bracci:om bor str fra
Romain Perraud:lil nic
Joseph-Antoine Bell:om ste bor
Abdou Traoré/abdoulaye traore:nic bor
Matthieu Chalmé/mathieu chalme:lil bor
Salomon Olembe:om nan
Chaouki Ben Saada:len nic
Anthony Mounier:ol ste nic mon
Guirane N'Daw:len nan ste
Stanley N'Soki/stanley pierre nsoki:psg nic fra
Bernard Bosquier:om ste fra
Christopher Wooh:len ren
Romain Alessandrini:om ren fra
Abdelkrim Merry Krimau/abdelkrim merry/abdelkarim krimau/abdelkrim krimau/abdemkrim krimau/krimau/merry krimau:lil ste str
Didier Couécou:om nan nic bor fra
Vincent Guérin:psg mon fra
Dominique Bathenay:psg ste fra
Jean Fernandez:om bor fra
Léon Glovacki:asm ste
Robert Malm:len mon
Raymond Kaelbel:asm str
Gabriel Boschilia:asm nan
Benjamin Bourigeaud:len ren
Baptiste Santamaria:ren nic
Gaëtan Laborde:ren nic bor mon
Adrien Thomasson/adrien ivan thomasson:len ren nan str
Clément Michelin/clement jerome michelin:len bor
Kévin Théophile-Catherine:ren ste
Mustapha El Hadaoui/mustafa el hadaoui/mustafa el haddaoui/mus la foudre:len ste nic
Didier Digard:psg nic fra
Irvin Cardona:asm ste
David Bellion:mun nic bor fra
Yacouba Sylla:ren mon
Antoine Cuissard:ren ste nic
Modibo Sagnan:len mon
Pontus Farnerud/hans pontus farnerud:asm str
Damien Le Tallec:bvb ren nan mon
Hervé Revelli:ste nic
Alaeddine Yahia/allaedine yahia:len ste nic
Mustapha Dahleb:psg nic
Patrice Garande:len nan ste mon
Godwin Okpara:psg str
Olivier Rouyer:ol str
Sanjin Prcić:ren str
Renaud Cohade:ste bor str
Sergi Palencia/sergi palencia hurtado:ste bor esp
Aldo Kalulu:ol ren
Ronael Pierre-Gabriel:asm nan ste str
Abdallah Liegeon/abdellah medjadi liegeon/abdellah liegeon/abdallah medjadi liegeon:asm str
Adama Diakhaby/adama salimou diakhaby:asm ren
Pape Sarr:len ste
Myziane Maolida:ol nic
Zaydou Youssouf:ste bor
Nicolas Maurice-Belay:asm bor
Jacques Abardonado:om nic fra
Marcel Aubour:ol ren nic
Hérita Ilunga/nkongolo herita ilunga/nkongolo ilunga:ren ste
Fleury Di Nallo:ol mon
Paul Baysse/paul adrien baysse:ste nic bor
Cédric Mongongu/cedric:asm mon
André Strappe/andre louis strappe:lil nan
Kévin Monnet-Paquet:len ste
Cheikh M'Bengue:ren ste
Stéphane Bahoken/bahoken stephane/stephane cedric bahoken:nic str
Philippe Montanier:nan ste
Lucas da Cunha:ren nic
Nicolas Pallois:nan bor
Georges Carnus:om ste fra
Oscar Heisserer:ol str
Patrice Rio:ren nan
Wesley Saïd:len ren
Enzo Crivelli:ste bor
Julien Darui:lil mon
Habib Bamogo/nomwaya habib bamogo:om nan nic mon
Mamadou Bagayoko:nan nic str
Faitout Maouassa/christ emmanuel maouassa:len ren mon
Joris Gnagnon:sev ren ste
Florian Sotoca:len mon
Giora Spiegel/gyora spiegel:ol str
Vincent Pajot:ren ste
Benjamin André:lil ren
Gaëtan Charbonnier:ste mon fra
Julien Sablé:len ste nic
Valentin Eysseric:asm nan ste nic
Maxime Le Marchand:ren nic str
Cédric Kanté:nic str
Alexis Claude-Maurice:len nic
Ignatius Ganago:len nan nic
Olivier Sorlin:asm ren mon
Dennis Appiah:asm nan ste
Melvin Bard:ol nic
Sofiane Diop:asm ren nic
Philippe Léonard:asm nic
Joseph Alcazar/pepito alcazar:om nic fra
Jean-Philippe Durand:om bor fra
Robert Budzynski:len nan
Ernst Stojaspal:asm str
Pape Diakhaté/papa malickou diakhate:ol ste
Frank Farina/franck farina:lil str
Ibrahima Bakayoko/ibrahim bakayoko:om mon
Roman Kosecki/roman jacek kosecki:atm nan mon
Timothée Pembélé/timothee dembele/timothee joseph pembele:psg bor fra
Johann Lepenant:ol nan
Fabien Lemoine:ren ste
Gaël Danic:ol ren
Alexandre Oukidja:lil str
Yohan Mollo:asm ste
Hector De Bourgoing:nic bor
François Heutte:lil ste
Joseph Bonnel:om mon fra
Gunnar Andersson/gunnar saffle andersson/saffle:om bor mon fra
Pierre Sinibaldi:ol nan
Mickaël Pagis/mickael serge pagis:om ren str fra
Bilal Boutobba:om mon fra
Loïs Diony:nan ste
Frédéric Guilbert:nan bor str
Jean Castaneda:om ste fra
Enock Kwateng:nan bor
Romain Del Castillo:ol ren
Daniel Moreira:len ren
Habib Habibou/mahamadou bezannier/mouhamadou habib habibou/mouhamadou habibou:len ren
Bruno Génésio:ol nic
Christian Bekamenga/aymard christian bekamenga:len nan
Abderrahman Mahjoub/abderrahmane mahjoub/abderrahman belmahjoub/abderrahmane belmahjoub:nic mon
Bill Tchato:nic str mon
Olivier Monterrubio:len ren nan
Nicolas Gillet:len nan
Sammy Traoré:psg nic
André Chorda:nic bor
Grégory Bourillon:psg ren fra
Granddi N'Goyi/granddi ngoyi majundu/majundu/ngoyi:psg nan
Christophe Ohrel:ren ste
Arnold Mvuemba/makengo arnold mvuemba:ol ren
David Régis:len str
Jacky Simon/jacques simon:nan bor
Larrys Mabiala/larrys mabiala destin/mabiala:psg nic
Salvador Artigas:fcb ren bor esp
Saïdou Sow:nan ste str
Quentin Merlin:om ren nan fra
Didier Sénac/didier rene senac:len bor
Dominique Bijotat:asm bor
Karim Maroc:ol mon
Maxime Dupé:nan nic
Franck Honorat:ste nic
Jean-Philippe Rohr:asm nic
Bryan Dabo:ste mon
Lucien Leduc:ste mon
Jean-Claude Darcheville:ren nan bor
René Dereuddre:len nan
Jean-Jacques Eydelie:om nan fra
Lionel Letizi:psg nic fra
Falaye Sacko:ste mon
Yassine Jebbour:ren mon
Zoran Vujović:nic bor
Georges Lamia:ren nic
Samuel Grandsir:asm str
Abdelaziz Ben Tifour/abdelhaziz ben tifour:asm nic
Abdelkader Ben Bouali:om mon fra
Francis Gillot:len str
Youssouf Falikou Fofana/yousouf falikou fofana/youssouf fofana:asm bor
Pedro Filipe Mendes/pedro mendes:rma ren mon por
Simon Pouplin:ren nic
Cédric Barbosa:ren mon
Jacques Foix:ste nic
Damien Da Silva:ol ren
Nicolas Ouédec:psg nan mon fra
Rémy Vogel/remi vogel:asm str
Mahdi Camara:ren ste
Stefan Bajic:ste str
Benjamin Corgnet:ste str
Nenad Stojković:asm mon
Wilfried Dalmat:om nan
Gilbert Gress/gilberto gress:om str fra
Garry Bocaly:om mon fra
Alejandro Alonso/alejandro cesar alonso:asm ste bor
Ronny Rodelin/sylvio ronny rodelin:lil nan
Jacques Faty/doudou jacques faty:om ren
Lilian Laslandes:nic bor
Niels Nkounkou/niels patrick nkounkou:om ste nic fra
Sékou Mara:bor str
Abakar Sylla:nan str
Mohammed Chaouch/mohamed chaouch:ste nic
Olivier Veigneau:asm nan nic
Éric Bauthéac:lil nic
Laurent Abergel:om nic fra
Victor Agali:om nic
Benoît Angbwa:lil mon
Kermit Erasmus:len ren
Valentín Vada:ste bor
Ludovic Baal:len ren
Olivier Echouafni:om ren nic str fra
Lucien Aubey:len ren
Razak Boukari/abdoulrazak boukari/abdoul razak boukari:len ren
Jean Laurent/jean prosper laurent:ren mon
Jocelyn Gourvennec/jocelyn francois gourvennec:om ren nan mon fra
Noureddine Kourichi/nourredine kourichi/nordine kourichi/noureddine abdallah kourichi:lil bor
Patrice Carteron:ol ren ste
Issam El Adoua:len nan
Ibrahima Sissoko:nan str
Nicolas de Préville:lil bor
Franck Dja Djédjé:psg nic str fra
Nicolas Cozza:nan mon
Emerson Conceição/emerson da conceicao/da conceicao emerson:lil ren
Matthieu Dreyer/mathieu dreyer:ste str
Michel Brusseaux:ste nic
Lucas Perrin:om nan str fra
Nestor Subiat:ste str
Johan Audel:lil nan nic
Elliot Grandin/eliot grandin:om nic fra
Jean Bastien:om mon fra
Cédric Bardon:ol ren
Rémy Riou:ol nan
Japhet N'Doram:asm nan
Badredine Bouanani:lil nic
Nicolas Fauvergue:lil str
Paul Nardi:asm ren
Florent Mollet:nan mon
Xeka:lil ren
Bingourou Kamara:str mon
Olivier Bonnes/olivier harouna bonnes:lil nan
Aloísio/aloisio chulapa:psg ste bre
Jonas Martin/jonas serge martin:lil ren str mon
Éric Mouloungui:nic str
Christian Sarramagna:ste mon
Alim Ben Mabrouk/halim benmabrouk/halim ben mabrouk:ol bor
Robert Nouzaret:ol bor mon
Denis Petrić:len nan
Cyril Jeunechamp/jeunechamp:ren nic mon
Lionel Carole/lionel jules carole:sev nan str
Teddy Richert:lil bor
Lenny Pintor:ol ste
Víctor Bonilla:nan mon
Brahim Hemdani:om str
Jean-Michel Larqué/captain larque:psg ste fra
Gabriel Cichero:len nan
Jean-Claude Lemoult:psg mon fra
Sébastien Puygrenier/sebastien nicolas puygrenier:asm ren
Víctor Hugo Montaño:ren mon
Damien Grégorini:om nic fra
Matthis Abline:asm ren nan
Warmed Omari:ol ren
Didier Tholot:ste bor
Pierre Bernard:ste bor
Patrick Parizon:lil ste
Dimitri Cavaré/dimitri kevin cavare:len ren
Jonathan Gradit:len bor
Sada Thioub:ste nic
Edmond Kramer:nic mon
Christophe Revault:psg ren fra
Fabien Centonze:len nan
Philippe Anziani:asm nan
Jean-Louis Zanon:om ste fra
Mathieu Cafaro:nan ste
Paul Lasne/paul bastien lasne:bor mon
Yannis Salibur/yanis salibur/yannis romaric salibur:lil ste
Geoffrey Dernis:lil ste mon
Jules Dewaquez/jules aime devaquez/jules devaquez:om nic fra
Laurent Batlles:om ren ste bor fra
Sébastien Roudet:len nic
Stéphane Paille:ol bor mon
Fabrice Pancrate/fabrice dimitri pancrate:psg nan fra
Charly Loubet/charles loubet:om nic fra
Djamel Bakar:asm mon
Luigi Pieroni:len nan
Salim Arrache/mhamed salim arrache:om str
Kader Mangane/abdou kader mangane/abou kader mangane:len ren str
Dilane Bakwa:lil bor str
Bilal Nadir:om nic fra
Mathis Amougou:che ste str fra
Mauro Cetto:lil nan
Jean-Guy Wallemme/jean guy walleme/wallemme:len ste
Joris Delle:len nic
Alexandre Mendy:nic bor str mon
Romain Pitau:len nic mon
Bengali-Fodé Koita:len mon
Jean-Claude Pagal:len ste
Vicky Peretz/itzhak peretz:ren str
Idriss Saadi:ste str
Jean Batmale:ren nic
Louis Cardiet:psg ren fra
Arnaud Souquet:lil nic mon
Jacky Vergnes/jacques vergnes:bor str mon
Gerzino Nyamsi:ren str
Jean-Luc Vasseur:psg ren ste fra
William Rémy:len mon
Amara Diané:psg str
Yacine Qasmi:psg ren fra
Florian Tardieu:ste mon
Pascal Baills/pascale baills:om str mon fra
Metehan Güçlü:psg ren fra
René-Jean Jacquet/rene jacquet:lil bor
Julien Le Cardinal:len ste
Jean-Pierre Cyprien:om ren ste fra
Félix Lemaréchal:asm str
Matthieu Valverde/mathieu valverde:ol bor
Naoufel El Hannach:psg mon fra
Pierre Ducasse:len bor
Vincent Hognon:ste nic
Robby Langers/robert langers/langers robby/roby langers:om nic
Birama Touré:nan mon
Jérémie Porsan-Clemente:om ste mon
Christian Brüls:ren nic
Sylvain Legwinski:asm bor
Olivier Dall'Oglio:ren str
Martin Djetou/martin okelo djetou:asm nic str
Loïc Badiashile:asm ren
Jean-Philippe Sabo/jean philipe sabo/jean phillipe sabo:om str mon fra
David Gigliotti:asm ste
Omar Sahnoun:nan bor
Abdelilah Fahmi/abdel fahmi:lil str
Kader Ferhaoui/abdelkader ferhaoui:ste mon
Abderrahman Ibrir/abderrahmane ibrir:om bor fra
José Cobos/chiquito cobos:psg nic str fra
Stéphane Ziani:len ren nan bor
Robert Lamartine:ren mon
Hervé Bugnet:bor mon
Jean Harisson Marcelin/jean marcelin:asm bor
Florian Raspentino:om nan fra
Lilian Brassier:om ren
Jérôme Bonnissel:om bor mon fra
Maxime Bernauer:ren ste
Jean Grumellon:asm ren nic
Albert Baning/albert legrand baning:psg str
Olivier Thomert:len ren
Joseph Yegba Maya/yegba maya joseph:om str
Anthony Ribelin:ren mon
Massamba Sambou/massamba lo sambou:asm nan
Jean-Noël Huck:psg nic str fra
Régis Gurtner:len str
César Augusto Belli Michelon/cesar belli/cesar michelon:psg ren bre
Nambatingue Toko/nabatingue toko/nabatingue tokomon dieudonne:psg nic bor str
Grégory Malicki:lil ren
Stéphane Diarra:ren ste
Grégory Paisley:psg ren nic str fra
Lionel Potillon:psg ste fra
Pierre-Yves André:ren nan
Jakob Friis-Hansen/jacob friis hansen:lil bor
Sidi Keita/sidi yaya keita:len str
Roland Mitoraj:psg ste bor fra
Camille Libar:bor str
Claude Quittet:asm nic
Victor Trossero/oscar victor trossero:asm nan mon
Henri Skiba:asm str
Yves Mariot/mariot:ol nic
Alain Caveglia:ol nan
Sékou Touré:nic mon
Francis Piasecki:psg str fra
Bernard Zénier:om bor fra
Florian Jarjat:nan nic
Stéphane Darbion:nan mon
Quentin Othon:nan str
Sébastien Grax:asm ste
Karim El Mourabet/abdelkarim el mourabet:lil nan
Yves Deroff:nan str
Jean-François Jodar:ol str
Kader Bamba/abdoul kader bamba:nan ste
Pépi Humpal/josef humpal/jozef humpal:str mon
Victor Nurenberg/vic nurenberg/vic nuremberg:ol nic
Ladislas Douniama/douniama:lil str
Patrick Cubaynes:om str mon fra
Léonard Specht:bor str
Joe Nagbe:asm nic
Bamo Meïté/bamo abdoul meite:om mon fra
Grégoire Puel:ol nic
Gérald Cid:nic bor
Jody Viviani:ste mon
Cédric Varrault:ste nic
Tchiressoua Guel:om ste
Raymond Xuereb:om mon
Patrick Barul:len nic
Willy Grondin:psg nan fra
Ulrich Le Pen:ren str
Youcef Sekour/youssef sekour/youssouf sekour:nan bor
Fabrice Fernandes:om ren fra
Alex Dias/alex dias almeida:psg ste bre
André Rey:nic str
Éric Pécout:asm nan str fra
Gérard Buscher:nan nic mon
Harlington Shereni:nan str
Jacques Faivre/jacky faivre:ren ste nic
Jean-Luc Dogon:ren bor str
Jérôme Gnako:asm nic bor
Michel Mézy:lil mon
Philippe Redon:psg ren ste bor fra
Yvon Goujon:ren ste
Jean-Paul Rabier:len ren
André Simonyi/andras simonyi:lil ren
Bert Carlier/bart carlier:asm str
Tony Heurtebis:ren nan
André Betta:ren bor
Erich Habitzl:len nan
Karl Humenberger:ste str
Nicolas Saint-Ruf:len mon
Jean-Christophe Thomas:om ren ste fra
Yoann Arquin:psg nan
Édouard Crut:om nic fra
Bruno Carotti:psg nan ste mon fra esp
Stéphane Noro:lil str
Albert Gemmrich:lil nic bor str
Mehdi Zerkane:asm bor
Salim Ben Seghir:om nic fra
Junior Mwanga:nan bor str
Rabby Nzingoula:str mon
Laurent Huard:ren ste
Hervé Alicarte:bor mon
Eddy Capron:ren nan
Ghislain Printant:ste mon
Ginès Gonzales/gines gonzalez:ste str
Guillaume Moullec:nan mon
Oscar Muller:ren nan
Grégory Lacombe:asm mon
Sébastien Pérez:om ste fra
Lilian Compan:ste mon
Joël Muller:ol nic
Johann Carrasso/johan carrasso:asm ren mon
Nicolas Goussé:ren nan
Leyti N'Diaye:om str
Alain Cantareil:om nic fra
Arsène Do Marcolino:len ren
Dario Grava:nic str
Francis Camerini:ste nic
Jean-Christophe Devaux:ol str
Jean-Louis Garcia:asm nan
Jean-Marc Ferratge:asm bor
Jean Gallice:ol bor
Mourad Benhamida:ol mon
Jonathan Martins Pereira/martins pereira:len nan
José Pasqualetti:ol mon
Joël Henry:lil nan nic
Marc Molitor/marco molitor:nic str
Eugène N'Jo Léa:ol ste
Paco Mateo/francisco mateo:fcb bor str esp
Pancho Gonzales/cesar hector gonzales/pancho gonzalez/cesar hector gonzalez/hector cesar gonzales:nan nic
Pascal Gastien:om nic fra
Philippe Tibeuf:asm ste
Pierre Mosca:asm mon
Raymond Keruzoré/keru:om ren fra
René Gallice:om bor fra
Robert Szczepaniak:ste str
Roger Jouve:nic str
Roger Rolhion:ste mon
Saïd Amara/amara said:bor str
Seïd Khiter:len str
Stéphane Collet:len nic str
Yves Triantafilos/yves triantafyllos:nan ste
Alpha Sissoko/nelson sissoko/nelson alpha sissoko:ste mon
Abou Ba/abou malal ba:nan bor
Fritz Émeran/fritz emeran nkusi:asm ren
Eddy Sylvestre/eddy sylvestre negadi:om nic fra
François Grenet:ren nic bor
Pierre Ducrocq:psg str fra
Christian Bassila/christian armel bassila:ol ren str
Frédéric Roux:ol bor
Cédrick Fiston:psg bor
Pascal Johansen:om str fra
Sébastien Faure:ol nan
Didier Notheaux:len ren
Joël Cantona:om ren fra
Henri Baillot:ren bor str
José Broissart:ol ste
Vincent Fernandez:psg str fra
Baptiste Valette:ste mon
Robert Rico:ren bor
Marko Muslin:asm nic
Nicolas Puydebois:ol str
Sébastien Carole:asm nic
Ostap Steckiw:ol nic
Bruno Basto:ste bor
Ihsan Sacko:nic str
Georges Peyroche:lil ste str
Anthony Scaramozzino:len nic
Francis Llacer:psg lil ste str mon fra
Georges Eo:om nan fra
Jean-Marc Chanelet:ol nan
Koczur Ferry/ferenc kocsur/ferry koczur/francois koczur/francois kokzur/jacques koczur:ste nic
Laurent Viaud:asm ren
Lyazid Sandjak/liazid sandjak:psg ste nic
Manuel Fernández/manu fernandez:len ste
Michel Pavon:bor mon
Pascal Janin:asm str
Patrick Rampillon:ren ste
Robert Lemaître:lil ren bor
Thomas Deruda:om mon fra
Stéphane Mahé:psg ren fra
Teddy Bertin:om str fra
Yannick Fischer:om bor str fra
Émile Antonio:ol nic
Éric Guérit:asm nic bor
Frédéric Tatarian:om nic fra
Jovan Ružić:ste nic
Cyril Chapuis:om ren str fra
Pär Bengtsson/per bengtsson:ren nic
Geoffrey Doumeng:len mon
Pierre Cornud:ste mon
Hugo Curioni/hugo alberto curioni:nan mon
Everson Pereira da Silva/everson pereira:psg nic bor
Vincent Gragnic:om str fra
Brandãozinho:asm nic
Junior Kadile/junior morau kadile:len ren
Ahmad Allée/ahmad adil abbas:ren ste
Ayanda Sishuba:len ren mon
Kaïl Boudache:ol nic
Ferenc Nyers/nyers ii:ste str
Éric Marester:asm str
Tony Kurbos/zvonko kurbos/toni kurbos:asm ste nic
Jérémy Vachoux:len ste
Jean-Hugues Ateba:psg nan
Patrick Guillou:ren ste
Alfonso Adolfo José Troisi Couto/charles/alfonso troisi:om mon arg
Anton Raab/antoine raab:ren nan
Bako Touré/bah sidiki toure/bakoroba toure/bassidiki toure:om nan
Bertrand Reuzeau:lil mon
Casimir Koza/casimir kozakiewicz:len str
Christophe Robert:asm nan ste
Claude Arribas:psg ren nan bor fra
Cédric Anselin:lil bor
Damien Tixier:len nan
Daniel Dutuel/daniel maurice dutuel:om bor fra
David Amadou M'Bodji/david papys mbodji/amadou mbodji/david mbodji:om str
Farès Bousdira/bousdira:len ren nic
Serge Le Dizet:ren nan
Philippe Delaye:ren mon
Jacky Lemée/jacques lemee:om str fra
Kévin Diaz:asm nic
Louis Finot:ren nic
Louis Gomis:nic bor
Marc Bourrier:len mon
Mickaël Marsiglia:om str fra
Philippe Raschke:asm bor str
Pierre Phelipon:psg bor fra
Ramon Muller:nan str
Roland Guillas:ste bor
Stéphane Cassard:str mon
Éric Mura:om str fra
Antony Gauvin/anthony gauvin:ste nic
Ali Mathlouthi/ali azouz mathlouthi:len str
Oan Djorkaeff:nan mon
Alexis Trouillet:ren nic
Abdoulaye Ousmane:lil str
Balthazar Pierret:nan nic
Enzo Molebe:ol mon
Yvon Pouliquen:ste str
Christophe Sanchez:ste bor mon
Yoann Bigné/yohan bigne:ren nic
Nicolas Sahnoun:bor mon
Albert Poli/alberto poli:psg ren fra ita
André Doye:len bor
André Guesdon:asm nic bor
Ancoub Mze Ali:len nic
Bruno Roux:psg ren fra
Charles Ducasse:om bor fra
Christophe Lagrange:len ste
Fabien Debec:ren ste
Guy Poitevin:lil nic
Gérard Coinçon:ste str
Jean-Charles Cirilli:ste nic
Jean-Christophe Rouvière:bor mon
José Souto:len str
Laurent Leroy:psg bor fra
Laurent Peyrelade:lil nan
Max Charbit/max nessim charbit:om ste fra
Nordine Ben Ali:asm bor str
Patrice Ferri:ol ste str
Robert Buigues:om bor fra
Romain Ferrier:bor mon
Romarin Billong/aime romarin billong:ol ste
Steven Pelé/estevan pelee/estevan pele/white:ren str
Sylvain Deplace:ol mon
Wilfried Moimbé:nan bor
Andreja Kojić:om bor
Colbert Marlot:len nic
Didié Angan/didier angan:psg nic
Boubacar Kébé:bor str
Miodrag Živaljević/zerda:ol ren
Romain Arghirudis/romain argyroudis:len nic
Samba N'Diaye:lil nan ste
Claude Dubaële:lil ren
Trazié Thomas/trazie thomas zai:nic bor
Rayane Doucouré/rayane sami doucoure:ren bor
Victor Orakpo:nic mon
Gérard Aygoui:om mon fra
Antony Ranieri:asm nic
David Alcibiade/david charles alcibiade:lil nan
Ali Sami Yachir/samir yachir:str mon
Armand Fouillen:ren ste
Georges Ba:nic mon
Carlos Ruiter/ruiter:asm bor
Christian André:psg mon fra
Christophe Deguerville:ol ste
Christophe Le Roux:ren nan
Christophe Meslin/daniel meslin:ren nic
Claude Barrabé:psg mon fra
Claude Fichaux:lil ste str
Dominique Aulanier:ste nic
Désiré Carré:nic str
Fabrice Grange:ol nan
Franck Priou:ol ste
Franck Renou:lil nan
Franck Vandecasteele:psg nic fra
Georges Hatz:lil ren
Henri Atamaniuk:len mon
Jacky Bonnevay:om nic fra
Jean-Christophe Marquet:om nic fra
Jean-François Daniel:lil ste nic bor
Jean-François Péron:len str
Jean-Luc Ribar:lil ren ste
Jean-Marie Elie:len ste
Jean-Pierre Bosser:psg nic fra
Jean-Pierre Teisseire:ol nic
Louis Pinat:ren nan
Loïc Lambert:ren ste
Marcel Gaillard:nic str
Mario Relmy:ren bor
Mickaël Rol:ol nic
Nenad Bjeković/nenad bjekovic jr:om nan
Olivier Pickeu:lil mon
Philippe N'Dioro:ol nic
Philippe Perilleux:lil mon
Raoul Chaisaz:om nic fra
Raymond Sentubéry:ren nic
Serge Perruchini:asm mon
Thierry Bonalair/thierry abel bonalair:lil nan
Éric Boucher:ol bor
Arthur Farh:om ren
Hicham Mlaab/icham mlaab:len ren nan fra
Michaël Citony/mickael citony:ren ste
Jean-Désiré Sikely/desire jean sikely:om mon
Bolek Tempowski/boleslaw tempowski:lil str mon
André Guillard:ste mon
Yassine Benhattab:nan mon
Julien Perrin:ol ste str
Youssef Abdelli:len nic
Adrien Louveau:len bor
Zoumana Diallo:nic str
Aaron Malouda:lil ren
Yaël Mouanga:bor mon
Nordan Mukiele:ren mon
René Donoyan:nan ste
Gerrit Vreken/gerrit vreeken/gerard vreken:asm nan
Ernő Németh:nic mon
Théodore Szkudlapski/theo szkudlapski:asm ren mon
Alexis N'Gambi:str mon
André Cristol:nic mon
Ange Di Caro:om bor fra
Bruno Steck:ren nan
Casimir Nowotarski/casimir novotarski:lil bor str
Christian Montes:asm bor str
Didier Thimothée:ste mon
Dominique Marais:ol ren
Emmanuel Hutteau:len str
François Milazzo:om nic fra
Frédéric Arpinon:nic str
Georges Janin:om bor fra
Georges Polny:asm ste
Georges Van Straelen:nan bor str
Jean-Claude Baulu:om ste fra
Jean-Jacques Etamé:lil str
Jean-Marc Schaer:ste nic
Jean-Paul Escale:om ren fra
Jean-Philippe Séchet:psg ste fra
Jean-Yves Kerjean:om ren fra
Jean Hédiart:om bor str mon fra
Jocelyn Rico:psg ren nic fra
Laurent Delamontagne:ol ren
Léon Rossi:ren nic
Marc Delaroche:asm bor
Michel Audrain:om ren bor fra
Mohammed Abderrazack/mohammed abderrazak:ol nic mon
Patrick Baldassara:ol mon
Patrick Rey:lil mon
Philippe Levenard:lil ren
Pierre Morice:nan ste nic
Robert Jacques:psg ste fra
Sébastien Michalowski:lil mon
Ted Kelton Agasson:lil ste
Thierry Oleksiak:lil ste nic
Yves Mangione:ren nic
Arnoldo Granella:nic bor
Marco Di Costanzo:ren nic
Simon Feindouno/simon pierre feindouno:len nic
Christophe Lestrade:psg bor fra
Antoine Rodriguez/athanasio rodriguez:ol ste bor
Brahima Doukansy:om ste fra
Guy Delhumeau:psg nic fra
Yann Dobo:asm ste
René Raphy:ren nic
Grégory Ursule:ren bor
Mohamed Firoud/ahmed firoud:ren nic
Antoine Martinez:om bor fra
Jean Oleksiak/jean olekziak:lil ste
Michel Rouquette:asm ste
Philippe Piat/philippe jean piat:asm str
Barthélémy Mésas:om mon fra
Abderrahmane Boumedienne/boumedienne abderrhamane:om mon fra
Ake Hjalmarsson/ake robert hjalmarsson:ol nic bor
Antoine Pascual:ren mon
Antoine Pons:asm mon
Éric Dewilder:om bor fra
Jean-François Douis:psg nic fra
Bob Sénoussi/al habbo senoussi:lil ren nic
Souilem Gnaoui:om nic
François Mercurio:om mon fra
Frédéric N'Doumbé:ste mon
Guy Huguet:ste nic
Guy Nosibor:psg ren fra
Guy Simon:ren mon
Gérard Bernardet:om mon fra
Gérard Bourbotte:lil str
Henri Fontaine:om mon fra
Jacques Debeillex/jacques debelleix:lil bor
Laurent Morestin:ol ste
Marc Pascal:om nic bor fra
Marcel Miquel:om nic fra
Michel Watteau:lil ren
Moké Kajima:psg ren fra
Patrice Eyraud:om nan fra
Roger Mindonnet:nic str
Sylvain Léandri:psg nic fra
Yannick Guillochon:psg ren fra
Émile Scharwath:ren str
Abderrahmane Yousfi:om ren
David Castilla:nan nic
William Stanger:psg ren fra
Patrick Grappin:psg ren fra
Alfred Kaucsar:ol ren mon
Karel Kudrna:nic mon
Philippe Flucklinger:str mon
René Rebibo:om bor mon fra
Maurice Sellin:ren nan
Fabrice Mège:asm ste nic str
Pierre Dell'Oste:asm ren mon
Nicolas Imbernon:ren mon
Albert Durand:om mon fra
Alfred Vitalis:asm str
Alphonse Rolland:ol nic bor str
Ben Kaddour M'Barek:bor mon
Ben Mohamed Bouchaïb:om mon fra
Boujemaa Kmiti:ste nic
Clément Garcia:lil mon
Cédric Mionnet:len nic
Daniel Zorzetto:asm mon
David Garcion:lil nan
Dominique Thomas:lil bor
Dominique Vésir:ren ste
Edmond Boulle:om bor fra
Ernesto Gianella:asm nic
Fabien Lefèvre:asm mon
Fabien Piveteau:asm nic
Fernand Pordié:asm ren
Franco Vignola:om nic str fra
François Bonnet:om ren ste mon fra
Frédéric Martin:nic mon
Gaston Gardet:ren ste
Jiří Šefelín/georges sefelin:ren mon
Guy Nungesser:lil str
Guy Rabstejnek:asm ren
Gérard Migeon:om ste fra
Hector Maison/hector jose maison:ol nic
Jacques Perais:asm nan
Jean-Paul Bernad:ol nic
Jean-Pierre Kern:str mon
Justo Nuevo:lil ren
Léon Alpsteg:ste mon
Marcel Pujalte:om mon fra
Mohamed Mahjoub:om mon
Olivier Fauconnier/olivier toutoute fauconnier:len nic
Omar Ben Driss:nic mon
Philippe Thys:om nan str fra
Pierre Granier:om nic mon fra
Pierre Tournier:om mon fra
Rafael Santos:nan nic
Raymond Fiori:nan bor
Robert Philippe:ste str
Robert Sab:ste nic
Roger Vialleron:asm ren ste
Roland Merschel:om str fra
Ronan Salaün:ren bor
Régis Bruneton:om nic fra
Stéphane Roche/stepane roche:ol nic
Vincent Petit:str mon
Namakoro Diallo:ren bor
Bruno Zboralski:om mon fra
Karl Lechner:ren bor
Guy Cauvin:lil nic
Michel Luzi:om str fra
Larbi Chicha:om str
Ahmed Nemeur:ste nic bor
Joseph Plesiak/jozef plesiak:ren bor str
Luis Osoro:bor mon
Paul Perez:nan nic bor
Dominique Ruff:asm nic bor
Louis Salson:om bor fra
Frédéric Christen:asm str
Maurice Singier:lil nan
Paul Bersoullé:nan nic
Roger Planté:bor str
Aridex Calligaris:ol ste
Guy Mengual:asm nic
Laurent Lassagne:ol bor
Yannick Bajeot:ol ren
Émile Legangnoux Gp de Ewan/emile legangnoux:ren str
Serge Recordier:asm ste
Abdelkader Amar:ste nic
Paul El Hadidji/marcel hadidji:om ste fra
Jean-Marc Knapp:ol str
Roger Orengo:asm nan
Oswaldo Minci:ren nan
Jean De Cecco:ol nan ste
Jean Saunier:asm nan
Didier Gilles:om ste fra
Joseph Brotons:om ren fra
Michel Flos:om bor fra
René Izquierdo:ol ren
Jean Markiewicz:om nan mon fra
Stéphane Plancque:lil bor str
Thierry Fernier:nan bor
Aimé Brusset:asm mon
Alain Doaré:lil ren
Alain Rizzo:ren nic
Alfred Gérard:ren nan
Alphonse Le Gall:om ren bor fra
André Amitrano:asm nic
André Castel:nan ste
André Champel:asm mon
André Dautheribes:om mon fra
André Ferri:ol nic bor
André Le Menn:ren nan
André Voisembert:asm bor
Antoine Gorius:ol nan ste
Barthélémy Gallard:nan nic
Bernard Tischner:ren str mon
Michel Cristobal:ol ste bor
Serge Hestroffer:bor str
Pierre Nabat:bor str
Gérard Bertrand:asm bor
Jean Domenger:nan bor
Martin Moudio:nan bor
Charles Créteur:len ste
Claude Andrien:lil bor
Claude Battistella:asm ren str
Cyriaque Didaux:lil str
Cédric Carrez:lil nic
Daniel Tallineau:om bor fra
Raymond Wozniezko/miccrystaw wozniesko/raymond wozniesko:nan bor
David Andréani:nan nic
Didier Desremeaux:bor str
Émile Denegri:nic mon
Ernest Bodini/bodini:asm nan
Eugène Abautret:nan str
Yves Texier:asm bor
Franck Mantaux/franck manteaux:psg ren fra
François Blin:ren ste
François Fassone:nan nic
Gaston Plovie:ste nic
Georges Calmettes:ren mon
Georges Dupraz:ol mon
Georges Grabowski:nan bor
Georges Thomas:asm nic
Gilbert Marguerite:nic mon
Gilles Leclerc:ste str
Gérard Lefillatre/gerard le fillatre:ren nic
Gérard Saliné:ren bor
Gérard Tonnel:ren str
Hammadi Henia:asm mon
Henri Gouès:ren mon
Hervé Othily:bor mon
Jacky Colin:ol ren
Jacky Paillard:ren str
Jacques Bonnet:om nic mon fra
Jacques Castellan:ren bor
James Poncet:om nic fra
Jean-Charles De Bono:om bor fra
Jean-Christophe Cano:om ren fra
François Villa/jean francois villa:asm bor
Jean-Jacques Nono:ol mon
Jean-Louis Masse:asm bor mon
Jean-Luc Buisine:lil str
Jean-Marie Couronne:nan bor mon
Jean-Marie Courtin:asm bor
Jean-Michel Lachot:lil str
Jean-Noël Dusé:lil ren
Jean-Pierre Médan:nic mon fra
Jean Avellaneda:om bor fra
Jean Miramond:asm mon
Jean Tison:lil str
Joseph Bessero:asm nic
Joseph Cauwelier:asm nan
Joseph Hartmann:lil ste
José Lopez:bor str
Joël Fréchet:ol mon
Joël Prou:nan str
József Ebner/joseph ebner:ren mon
Louis Ferrié:lil mon
Louis Pirroni:asm nic mon
Marc Zanotti:ste bor
Maurice Serrus:nic str
Max Alauzun:om mon fra
Pascal Françoise:lil ste nic
Patrice Lestage:ste bor
Patrice Mayet:ren nan
Patrice Scrimenti/scrimenti:om ste fra
Patrick Rabathaly:lil nic
Patrick Revelles:asm ste
Paul Altavelle:asm nic str
Philippe Barraud:lil ren
Philippe Levavasseur:lil nan
Philippe Millot:ol ste mon
Pierre Sbaïz:ste str
Pierre Sither/pierre syther:ren str
Pierre Teysseyre:ren mon
René Démaret:asm str mon
René Samzun:nan mon
René Wolnin:bor mon
Rezső Kohut/rozso kohut:om mon
Robert Bahl:asm str
Robert Barraja:nic str
Robert Salen:ol ste
Robin Huc:ste nic mon
Roger Duffez:ol str
Roger Moine:nan mon
Roger Thévenot:ren str
Roland Amar:om mon fra
Roland Predal:om mon fra
Roland Tilipsky/roland tylipski:nic bor str mon
Réginald Dortomb:ren bor
Thierry Ninot:asm ren
Valdimir Matausic:str mon
Vinko Trskan:ol mon
Walter De Cecco:lil str
Zygmunt Chlosta:asm ren
Émile Chalvidan:ste mon
Émile Dahan:om ren str mon fra
Émile Wassmer:lil ste
Émile Daniel:ol str
Jules Miramond:ren ste
Marc Bachortz:len nan
Gérard Burkle:asm str
Santiago Bessonnart:lil bor mon
René Bouteiller:ren nan
Alpha Diallo/futbolista frances:len bor
Rachid Belaid:nic mon
Valentin Navarro:lil ste
Louis Leclerc:len str
Johan Cruijff/johan cruyff/hendrik johannes cruijff:fcb ned
Michel Platini/michel francois platini:juv ste fra
Alfredo Di Stéfano/alfredo distefano/alfredo di stephano/di stefano:rma esp arg
Marco van Basten/marcel van basten/van basten:mil ned
Vinicius Júnior/vini jr:rma bre
Romário/carlos baixinho:fcb bre
Marcelo/marcelo vieira:rma bre
David Silva/david jimenez silva:mci esp
N'Golo Kanté:che fra
Pepe/kepler pepe:rma por
Virgil van Dijk:liv ned
Nani:mun por
Javier Zanetti/javier adelmar zanetti:int arg
Roberto Firmino:liv bre
Bruno Fernandes:mun por
Frank Rijkaard/franck rijkaard/franklin edmundo rijkaard/rijkaard:mil ned
Marc-André ter Stegen:fcb all
Ronald Koeman:fcb ned
Julian Draxler/draxler:psg all
Per Mertesacker/bfg/big fucking german/big german:ars all
Lautaro Martínez/lautaro javier martinez:int arg
Dirk Kuyt/dirk kuijt/kuyt:liv ned
Shkodran Mustafi:ars all
Júlio César:int bre
Santiago Cazorla/santi cazorla/santiago cazorla gonzalez:ars esp
Fernando Luiz Rosa/fernandinho/fernando luiz roza:mci bre
Michael Olise/michael akpovie olise/olise:bay fra
Nicolás Otamendi:mci arg
Oscar dos Santos Emboaba Júnior/oscar/oscar dos santos:che bre
Cody Gakpo/cody mathes gakpo:liv ned
Raphinha/raphael dias belloli:fcb ren bre
Rodrygo/rodrygo goes:rma bre
Eduardo Camavinga/eduardo celmi camavinga:rma ren fra
Diego Milito/diego alberto milito:int arg
Juan Román Riquelme:fcb arg
Frenkie de Jong:fcb ned
Richarlison/richarlison de andrade:tot bre
Marco Verratti:psg ita
Benedikt Höwedes:juv all
Ibrahim Afellay:fcb ned
Rui Patrício:rom por
Marcos Rojo/marquitos/marquitos rojo/marquinoooo:mun arg
Rui Costa/manuel rui costa:mil por
Ryan Babel/ryan guno babel:liv ned
Alexis Mac Allister:liv arg
Raymond Kopa/raymond kopaszewski:rma fra
Daniel Passarella/daniel alberto passarella:int arg
Nacho Monreal/ignacio monreal/ignacio monreal eraso/nacho monreal eraso:ars esp
Jasper Cillessen:fcb ned
Javi Martínez/javier martinez/javier martinez aguinaga:bay esp
Frank de Boer/franciscus de boer:fcb ned
Ezequiel Garay/alan ezequiel garay:rma arg
Paulo Ferreira:che por
Nelson de Jesus Silva/dida/nelson dida:mil bre
Laurent Koscielny:ars bor fra
Stefan de Vrij:int ned
Éder Gabriel Militão/eder militao:rma bre
Aymeric Laporte:mci esp
Anthony Gordon/anthony michael gordon:fcb ang
Moussa Sissoko:tot nan fra
John Heitinga/johnny heitinga:atm ned
Robert Enke:fcb all
Ederson Moraes/ederson:mci bre
Gilberto Silva:ars bre
Johan Neeskens/johannes jacobus neeskens/neeskens:fcb ned
Pablo Zabaleta:mci arg
Jorge Valdano/jorge alberto valdano/jorge valdano castellano/valdano/valdano jorge:rma arg
Lisandro Martínez:mun arg
Rodrigo de Paul:atm arg
Gabriel Martinelli:ars bre
Nuno Mendes:psg por
Kevin Trapp:psg all
Nélson Semedo/nelson cabral semedo:fcb por
David Raya/david raya martin:ars esp
Hélder Postiga:tot ste por
Rúben Dias:mci por
Paulo Roberto Falcão/falcao:rom bre
Anderson/luis anderson:mun bre
Manuel Almunia/manuel almunia rivero:ars esp
Philip Cocu/phillip cocu:fcb ned
Dayot Upamecano:bay fra
Jairzinho/jair ventura filho:om bre
Kurt Zouma/kurt happy zouma:che ste fra
Wout Weghorst/wouter weghorst:mun ned
Rodrigo Palacio:int arg
Didi/valdir pereira/waldir pereira/waldyr pereira:rma bre
Jô:mci bre
Lucas Biglia/lucas rodrigo biglia:mil arg
Vítor Ferreira/vitinha/vitor machado ferreira:psg por
Marcus Thuram:int fra
Claudio Caniggia:rom arg
Loris Karius/loris sven karius:liv all
João Neves:psg por
Robin Gosens/robin everardus gosens:int all
Ramires:che bre
Christian Karembeu:rma nan fra
Vavá/edvaldo izidio neto:atm bre
Richard Witschge/richard peter witschge:fcb bor ned
Alex Sandro:juv bre
Nico Paz/nicolas paz martinez:rma arg
Márcio Rafael Ferreira de Souza/rafinha:bay bre
Justin Kluivert/justin dean kluivert:rom nic ned
Gabriel Milito/gabriel alejandro milito/gaby milito:fcb arg
Roberto Di Matteo:che ita
Gregory van der Wiel:psg ned
Lucas Pezzini Leiva/lucas leiva:liv bre
Eduardo/eduardo carvalho:che por
Antony/antony dos santos:mun bre
Martín Zubimendi/martin zubimendi ibanez:ars esp
Valdo Filho/valdo:psg bre
Ángel Correa:atm arg
Roy Makaay:bay ned
Andreas Köpke:om all
Ron-Robert Zieler:mun all
Gilmar Luís Rinaldi/gilmar rinaldi:int bre
Antônio Carlos Zago/antonio zago/carlos zago:rom bre
Carlos Soler/carlos soler barragan:psg esp
Vítor Baía:fcb por
Fábio Simplício/fabio enrique simplicio/fabio henrique simplicio:rom bre
João Mário Eduardo/joao mario:int por
Davy Klaassen:int ned
Malcom/malcom silva:fcb bor bre
José Bosingwa:che por
Fábio/fabio da silva:mun nan bre
Aldair:rom bre
Vincent Candela:rom fra
Günter Netzer/g netzer/g t netzer/g th netzer/guenter netzer/guenter t netzer/guenter th netzer:rma all
Baltazar Maria de Morais Júnior/baltazar:atm ren bre
Toninho Cerezo/antonio carlos cerezo:rom bre
Fábio Júnior/fabio junior pereira:rom bre
José Carlos Nepomuceno Mozer/carlos mozer:om bre
Frederico Rodrigues Santos/fred:mun bre
Francisco Conceição/chico conceicao:juv por
Pedro Neto/pedro lomba neto:che por
Sergio Conceição/paulo sergio conceicao:int por
Jurrien Timber:ars ned
Mazinho Oliveira/mazinho:bay bre
Bodo Illgner:rma all
Gonçalo Guedes:psg por
Eljero Elia:juv ned
Elano/elano blumer:mci bre
Michel Vorm/michel armand vorm:tot ned
Giuseppe Rossi:mun ita
Lucho González/luis gonzalez/lucho gonzales/luis oscar gonzalez/luiz gonzalez:om arg
Ronald de Boer/ronaldus de boer:fcb ned
Luis Monti/luis fernando monti:juv ita arg
Teun Koopmeiners:juv ned
Eliaquim Mangala/eliaquim hans mangala:mci ste fra
Luiz Adriano:mil bre
Danilo Pereira:psg por
Robert Huth:che all
Federico Macheda/federico kiko macheda:mun ita
Edson Braafheid/edson rene braafheid:bay ned
José Enrique Sánchez/jose enrique:liv esp
Juan Foyth/juan marcos foyth:tot arg
Jérémy Mathieu:fcb fra
Robert Sánchez/robert lynch sanchez:che esp
Juan Musso/juan agustin musso:atm arg
Heurelho Gomes/gomes:tot bre
Denílson/denilson pereira neves:ars bre
Francisco Trincão:fcb por
Raimundo Orsi/raimundo bibian orsi:juv ita arg
Oscar Ruggeri/oscar alfredo ruggeri:rma arg
Roberto Pereyra/roberto sariguella/maxi pereyra/roberto maximiliano pereyra/tucu pereyra:juv arg
Giuliano Simeone/giuliano simeone baldini:atm arg
Gabriel Barbosa/gabigol/gabriel barbosa almeida:int bre
Ubaldo Fillol/ubaldo matildo fillol:atm arg
Francis Coquelin/francis joseph coquelin:ars nan fra
Bernardo:bay bre
Donny van de Beek:mun ned
Fábio Aurélio/fabio aurelio rodrigues:liv bre
Mikel San José/mikel san xose/sanjo:liv esp
Raí Souza Vieira de Oliveira/rai:psg bre
Ricardo Gabriel Álvarez/ricardo alvarez/ricky alvarez:int arg
Eduardo Salvio/eduardo cornelio salvio/eduardo antonio salvio/toto salvio:atm arg
João Pedro Junqueira de Jesus/joao pedro:che bre
Andreas Pereira:mun bre
Udo Lattek:fcb bay all
Patrick van Aanholt:che ned
Wesley Fofana/wesley llorafana/wesley tidjan fofana:che ste fra
Lucas Pérez/lucas perez martinez:ars esp
Marten de Roon:rom ned
Royston Drenthe/royston ricky drenthe:rma ned
Julio Cruz/julio ricardo cruz:int arg
Aron Winter/aaron winter:int ned
Uli Stielike/ulrich stielike:rma all
Adrián San Miguel del Castillo/adrian:liv esp
Gleison Bremer Silva Nascimento/bremer/gleison bremer:juv bre
Micky van de Ven:tot ned
Nick Woltemade:juv all
Matheus Nunes/matheus luiz nunes:mci por
Franco Mastantuono/mastantuono:rma arg
Henrique Hilário/hilario:che por
Marcos Senesi:tot arg
Lewis Holtby/lewis harry holtby:tot all
Fernando Couto:fcb por
Tyrell Malacia:mun ned
Augusto Fernández/augusto matias fernandez:atm ste arg
Helmut Haller:juv all
Mauro Zárate/mauro matias zarate:int arg
Lucas Piazón/lucas domingues piazon:che bre
Kenedy/robert a kenedy/robert kenedy:che bre
Steven Bergwijn/steven charles bergwijn:tot ned
Kléberson/jose kleberson/jose kleberson pereira:mun bre
Sébastien Frey/sebastian frey:int fra
Sérgio Cláudio dos Santos/serginho/serginho dos santos:mil bre
Maxence Lacroix/maxence guy lacroix:che fra
Étienne Capoue/etienne rene capoue:tot fra
Manu Koné/kouadio manu kone/kouadio kone:rom fra
Malick Thiaw/malick laye thiaw:mil all
Vitor Roque/mortadha roque:fcb bre
Jorrel Hato/jorrel evan hato:che ned
Samu Castillejo/samuel castillejo/samuel castillejo azuaga:mil esp
Jeffrey Bruma:che ned
Douglas/douglas pereira:fcb bre
Arnaut Groeneveld/arnaut danjuma/arnaut danjuma groeneveld:tot ned
Borja Valero/borja valero iglesias:int esp
Martin Jol/maarten cornelis jol:bay ned
Jan Kromkamp:liv ned
Antonio Barragán/antonio makakinho:liv esp
Kily González:int arg
Alexander Büttner:mun ned
Leo Franco/leonardo franco/leonardo noeren franco:atm arg
Quinten Timber:om ned
Hansi Müller/hans peter muller:int all
Fábio Carvalho:liv por ang
Vincent Janssen:tot ned
Rick Karsdorp:rom ned
Pascal Chimbonda/chimbonda:tot fra
Rodrigo Taddei/rodrigo ferrante taddei:rom bre
Franco Di Santo:che arg
Bert Trautmann/bernd trautmann/bernhard carl trautman/bernhard carl trautmann:mci all
Roberto Dinamite:fcb bre
Karl-Heinz Förster/karlheinz forster/karlheinz helmut forster:om all
Paulo Gazzaniga/paulo dino gazzaniga:tot arg
Yaya Sanogo:ars fra
Jan Wouters:bay ned
Jorge Andrade:juv por
Daniel Pacheco/dani pacheco/daniel pacheco lobato:liv esp
Luís Boa Morte:ars por
Juninho Paulista/juninho:atm bre
Abel Balbo/abel eduardo balbo:rom arg
João Vieira Pinto/joao pinto:atm por
Rayan Aït-Nouri:mci fra
Enrique Guaita/enrico guaita:rom ita arg
Stefan Ortega/stefan ortega moreno:mci all
Estevão Willian/estevao/estevao willian 67:che bre
Mateo Musacchio/mateo pablo musacchio:mil arg
Gabriel Obertan/gabriel antoine obertan:mun bor fra
Younès Kaboul:tot fra
Ricardo Oliveira:mil bre
Julien Faubert:rma bor fra
Juan Pablo Carrizo:int arg
Germán Burgos:atm arg
Sávio Bortolini Pimentel/savio/savio bortolini/sexoo al thiago:rma bor bre
Jan Paul van Hecke:tot ned
Arnau Tenas/arnau tenas bazan/arnau tenas urena:psg esp
Norberto Alonso:om arg
Cristhian Mosquera:ars esp
Lucas Beraldo/beraldo/lucas lopes beraldo:psg bre
Leandro Castán:rom bre
Álvaro González Soberón/alvaro:om esp
André Santos:ars bre
Kerlon/kerlon moura souza/kerlon moura:int bre
Edu/eduardo cesar gaspar/edu gaspar:ars bre
Wim Jonk:int ned
Hector Yazalde/hector casimiro yazalde/yazalde:om arg
Roger Ibañez da Silva/roger ibanez/ibanez:rom bre
Mbark Boussoufa/moubarak boussoufa:che ned
Stefan Bajčetić/stefan bajcetic maquieira:liv esp
José Mauri/jose agustin mauri/jose augustin mauri:mil ita arg
Felipe Augusto de Almeida Monteiro/felipe:atm bre
Willian José:rma bre
Andy van der Meyde:int ned
Mineiro:che bre
Jérémie Aliadière:ars fra
Daniel Ayala/daniel sanchez ayala:liv esp
Cléber Santana Loureiro/cleber santana:atm bre
Claudio Borghi:mil arg
Tiago Ilori:liv bor por
Reinaldo da Cruz Oliveira/reinaldo:psg bre
Asier Del Horno:che esp
Javier Garrido Behobide/javier garrido:mci esp
Dídac Vilà:mil esp
Digão:mil bre
Pedro Mendes/pedro miguel mendes:tot por
Rúben Micael:atm por
Luc Castaignos:int ned
Bernard Diomède:liv fra
Sepp van den Berg:liv ned
Ignasi Miquel/ignasi miquel pons:ars esp
Pizzi:atm por
Fábio Vieira:ars por
Alejandro Scopelli/alejandro scopelli casanova:rom ita arg
Luka Romero/luka romero bezzana:mil esp arg
José Ángel Valdés/cote/cote valdes:rom esp
Máximo Perrone:mci arg
Sérgio Oliveira:rom nan por
Pablo Maffeo:mci esp
Marc Roca/marc roca junque:bay esp
Ed de Goey/ed de goeij:che ned
Sander Westerveld:liv ned
Daniel Díaz/cata diaz/daniel alberto diaz:atm arg
Jérôme Fernandez:fcb fra
Mario Dino Crisis Melchiot/mario melchiot/dino crisis:che ren ned
Jonathan Biabiany/jonathan ludovic biabiany:int fra
Faas Wilkes/servaas wilkes:int ned
Lukas Nmecha/lukas okechukwu nmecha:mci all
Yann Aurel Bisseck:int all
Raymundo Ricardo Gomes/ricardo gomes/raimundo ricardo/raymundo ricardo/ricardo gomes raymundo:psg bre
Ilan Meslier/illan meslier/illan stephane meslier:ars fra
Darío Benedetto/simon nardin/pipa/pipa benedetto:om arg
Sandro Ranieri Guimarães Cordeiro/sandro raniere/sandro:tot bre
Rodrigo Ely:mil bre ita
Lesley Ugochukwu/chimuanya lesley ugochukwu:che ren fra
Jérémy Jacquet:liv ren fra
Renato Gaúcho/renato portaluppi:rom bre
Pedro Chirivella/pedro chirivella burgos:liv nan esp
Emerson Thome/emerson augusto thome:che bre
Iván Marcano:rom esp
Ariel Ibagaza:atm arg
Léo Baptistão/leonardo carrilho baptistao:atm bre
Felipe Mattioni/felipe mattioni rohde:mil bre
Lloyd Kelly/lloyd casius kelly:juv ang
Ricardo Roberto Barreto da Rocha/ricardo rocha:rma bre
Breno Borges/breno vinicius borges/breno rodrigues borges:bay bre
Attilio Demaría/atilio demaria/atilio jose demaria:int ita arg
Paulo Lima César Caju/paulo cezar lima/paulo cesar lima/paulo cesar caju/paulo cezar caju:om bre
Samuel Lino/samuel dias lino:atm bre
Mateus Fernandes:tot por
Anthony Le Tallec:liv ste fra
Marlon Santos/marlon:fcb nic bre
Éverton Santos:psg bre
Dino Sani:mil bre
Rômulo Souza Orestes Caldeira/romulo:juv bre ita
Marco Caneira/caneira/marco antonio caneira:int por
Bruno Zuculini/zucudios:mci arg
Herbert Kilpin:mil ang
Guilherme Siqueira/guilherme madalena siqueira:atm bre ita
Ruud Hesp/rudolfus hubertus hesp:fcb ned
Paul Bosvelt:mci ned
Arnold Mühren:mun ned
Carlos Augusto Zopolato Neves/carlos augusto:int bre
Adrián Bernabé/adrian bernabe garcia:mci esp
Rubinho/rubens fernando moedim:juv bre
Fernandão:om bre
Ricardo Villa/ricardo julio villa:tot arg
Destiny Udogie/iyenoma destiny udogie:tot ita
Cesare Casadei:che ita
Rodrigo Mora:rom por
Manuel García/manu garcia/manuel garcia alonso:mci esp
Zé Castro:atm por
Gedson Fernandes/gedson carvalho fernandes:tot por
Luiz Felipe Ramos Marchi:om ita
Miki Roqué/miquel roque farrero:liv esp
Sebastián Leto:liv arg
Fábio Rochemback:fcb bre
Kees Kist:psg ned
Vitorino Antunes:rom por
Horst Szymaniak:int all
Gabriel Calderón/gabriel humberto calderon:psg arg
Uwe Rösler:mci all
Eduardo Berizzo:om arg
Nehuén Pérez:atm arg
Josep Martínez/josep martinez riera:int esp
Devyne Rensch:rom ned
Junior Messias/junior walter messias/messias:mil bre
Carlos Jonás Alcaráz/carlos alcaraz/charly alcaraz:juv arg
Matteo Ruggeri:atm ita
Ângelo Gabriel/angelo:che str bre
Rubén Sobrino/ruben sobrinas:mci esp
Joel Castro Pereira/joel pereira:mun por
Abel Braga/carlos abel:psg bre
Rolando Bianchi/rolandinho:mci ita
Keirrison/keirisson carneiro/keirrison de souza:fcb bre
Rodrigo Possebon/rodrigo pereira possebon/rodrigo perreira possebon:mun bre ita
Enzo Zidane/enzo zidane fernandez/enzo fernandez/enzo alan zidane:rma fra esp
Josemi/josemi gonzalez:liv esp
Giovanni/giovanni silva/g10/g10vanni/giovanni messias/giovanni de oliveira:fcb bre
Roberto Oscar Bonano/roberto bonano/bonano:fcb arg
Jonathan Cícero Moreira/jonathan moreira:int bre
Sacha Boey:bay ren fra
Michael Frontzeck:mci all
Humberto Maschio/humberto dionisio maschio:int ita arg
Vitor Reis:mci bre
Geovany Quenda:che por
Marco Palestra:che ita
Pedro Manfredini/pedro waldemar manfredini:rom arg
Pablo Felipe Teixeira:rma bre
Paulo Assunção:atm bre
Axel Werner/alex werner/axel wilfredo werner:atm arg
Sergi Canós/sergi canos tenes:liv esp
Leivinha:atm bre
Joel Camargo:psg bre
Damien Plessis:liv fra
Omar Richards:bay ang
Pedro Botelho:ars bre
Ronald Waterreus:mci ned
Bruno Peres:rom bre
Elias/elias mendes trindade:atm bre
Albano Bizzarri/albano benjamin bizzarri:rma arg
Ki-Jana Hoever:liv ned
Enzo Le Fée:rom ren fra
Humberto Coelho/umberto coelho:psg por
Giovanni Leoni:liv ita
Fernando Cruz:psg por
Nathan Allan de Souza/nathan:che bre
José Marcelo Ferreira/ze maria/marcelo ze maria:int bre
Rodrigo Batata:psg bre
Fernando Moner/fernando daniel moner:atm arg
Luís Pereira/luis edmundo pereira:atm bre
Léo Duarte:mil bre
Philippe Sandler:mci ned
Marcelinho/marcelinho paraiba/marcelo dos santos:om bre
Matheus Fernandes:fcb bre
Mariano González/mariano nicolas gonzalez:int arg
Alcides/alcides araujo alves:che bre
Júlio Sérgio/julio sergio bertagnoli:rom bre
Kaio Jorge:juv bre
Mohammed Ihattaren/mohamed ihattaren/mohamed amine ihattaren:juv ned
Wellington Alves da Silva/wellington silva:ars bre
Maurizio Gaudino:mci all
Javier Pinola/javier horacio pinola:atm arg
Gonzalo Bergessio/gonzalo ruben bergessio:rma arg
Alfredo Rojas:atm arg
Emanuel Emegha:che str ned
João Carlos Teixeira:liv por
Marquinhos (2003)/marquinhos:ars nan bre
Wesley França/wesley:rom bre
Facundo Buonanotte/facundo valentin buonanotte:che arg
Artur Moraes/artur:rom bre
Leonel Vangioni/leonel jesus vangioni:mil arg
Florian Lejeune:mci fra
Marcos Assunção:rom bre
Allan Rodrigues de Souza/allan:liv bre
Dória/matheus doria/matheus doria macedo/culion fc:om bre
Trevor Steven/trevor mcgregor steven:om ang
Sebastián Riep/rodrigo riep/rodrigo sebastian riep:fcb arg
Sílvio Manuel Pereira:atm por
Lisandro Ezequiel López:int arg
Francisco Farinós/javier farinos/francisco javier farinos:int esp
Juan Carlos Lorenzo/toto lorenzo:atm arg
Dário Essugo:che str por
Samuel Iling-Junior:juv ang
Gabriel Moscardo:psg bre
Leonardo Rodríguez:om arg
Marquinho:rom bre
Thomas Eisfeld:ars all
Aloísio Pires Alves/aloisio pires/aloisio/aloisio ii:fcb bre
Adaílton Martins Bolzan:psg bre
Tiago Dantas:bay por
Jonathan Silva/jonathan silvaa/jonathan cristian silvaa:rom arg
Marinho Peres:fcb bre
Raimond van der Gouw:mun ned
Rubén Ayala:atm arg
Luciano Becchio/luciano hector becchio:fcb arg
Luther Blissett/luther loide blissett:mil ang
Wilson Odobert:tot fra
Nicolás Spolli/nicolas federico spolli:rom arg
Matías Nahuel/matias nahuel leiva/nahuel:fcb arg
Enrique Wolff/quique wolff:rma arg
Sergio Tejera/sergio tejera rodriguez:che esp
Jack Greenwell/john richard greenwell:fcb ang
Amaury Bischoff/amaury armindo bischoff:ars fra por
Erhard Wunderlich/erhard sepp wunderlich:fcb all
Fabiano Eller:atm bre
Franck Songo'o:fcb fra
Arthur Johnson:rma ang
Gonzalo Villar/midfielder:rom esp
Rubén Botta:int arg
Rogelio Domínguez:rma arg
Pep Chavarría:che esp
Lucas Gourna-Douath:rom ste fra
Gerry Hitchens:int ang
Jonathan Rowe/jon rowe:om ang
Deivid Washington:che str bre
Álex Jiménez/alejandro jimenez sanchez:mil esp
Rubén Blanco Veiga/ruben blanco:om esp
Renato Cesarini:juv ita arg
José Ángel Pozo:mci esp
André Campos Moreira/andre moreira:atm por
Léo Bonatini:juv bre
Silva Batuta:fcb bre
Vitor Pelé/pele:int por
Landry Bonnefoi:juv str fra
Leandro Grimi/leandro damian grimi:mil arg
Noé Pamarot/noe elias pamarot:tot nic fra
Ludovic Sylvestre:fcb fra
Goku Joan Ángel Román/goku roman/joan angel roman/joan roman:mci esp
Grégoire Defrel/gregoire andre defrel:rom fra
João Virgínia:ars por
Rafael Camacho/rafa camacho:liv por
Igor Paixão:om bre
Nuno Morais:che por
Aparecido César/cesar aparecido rodrigues/cesar aparecido:int bre
Carlos Secretário/secretario:rma por
Sergio Araujo/sergio ezequiel araujo:fcb arg
Gabriel Appelt Pires/gabriel appelt:juv bre
Cher Ndour:psg ita
Santiago Castro/santi castro/santiago tomas castro:rom arg
Rinaldo Fioramonte Martino/rinaldo martino/rinaldo fioravante martino:juv ita arg
Nené (1942)/nene:juv bre
Gerson Guimarães Junior/gerson/gerson guimaraes ferreira:atm bre
Jorge Griffa:atm arg
Léonardo de Matos Cruz/leo matos:om bre
Alfredo Devincenzi/alfredo de vincenzi/alfredo ciriaco devincenzi:int arg
Oscar Más:rma arg
Marcos Ceará/ceara:psg bre
Rodrigo Becão/rodrigo nascimento franca:mil bre
Oliver Batista Meier:bay bre all
Hélder Cristóvão/helder:psg por
Moritz Volz:ars all
Dino Toppmöller/dino nicolas toppmoller:mci all
Jon Toral:ars esp
Ernesto Grillo:mil arg
Raúl Belén/raul oscar belen:fcb arg
Carlos Adriano de Souza Vieira/adriano gabiru:om bre
René Petit:rma fra
Emerson Moisés Costa:atm bre
Leonardo Pisculichi/mancillin:psg arg
Julio Pleguezuelo:ars esp
Ouasim Bouy:juv ned
Luan Peres Petroni/luan peres:om bre
Guillermo Burdisso/guillermo enio burdisso:rom arg
Sergio Contreras Pardo/koke/sergio koke:om esp
Denilson Martins Nascimento:psg bre
Ricardo Sérgio Rocha Azevedo/ricardo rocha:tot por
Daniel Montenegro/daniel rolfi montenegro:om arg
Gabriel Brazão:int bre
Felipe dal Belo/felipe/felipe dal bello:int bre
Fausto dos Santos:fcb bre
Marcos Paulo:atm por bre
Elinton Andrade/elinton sanchotene andrade:om por bre
Ricardo Ferreira:mil por
Dani:atm por
Fernando Giudicelli/fernando guidicelli:rma bor bre
Santiago Vernazza/carlos vernazza/ghito:mil arg
Jeffrey de Lange‎:om ned
Lamare Bogarde:fcb ned
Kayky:mci bre
Charlie Patiño:ars esp ang
Vinicius Tobias:rma bre
Honest Ahanor:che ita
Allan/allan andrade elias:mci bre
Cristian Ceballos/cristian ceballos prieto:tot esp
Luís Castro:rma por
Guido Vadalá/guido nahuel vadala:juv arg
Arturo Lupoli:ars ita
Andrade/jorge luis andrade:rom bre
Davide Petrucci:mun ita
Facundo Colidio:int arg
Claudio Gomes/claudio amarildo gomes:mci fra
João Mário:juv por
Christian Giménez/christian eduardo gimenez:om arg
Gláuber/honorato glauber:mci bre
Roque Olsen:rma arg
Marcelo Pagani/marcelo ernesto pagani:int arg
Enzo Barrenechea:juv arg
Christian Giménez (1981)/christian gimenez:rma arg
Ernesto Cucchiaroni:mil arg
Sebastián Rambert/esteban staniscia/esteban genaro staniscia/pascual rambert:int arg
Louis Hon:rma fra
Iarley/pedro iarley:rma bre
Matheus Pereira:juv bor bre
Jean-Michel Ferri:liv nan fra
Willem Hesselink/willem frederik hesselink:bay ned
Francisco Lima/francisco govinho lima/francisco lima gouvinho:rom bre
Rogério Oliveira da Silva/rogerio:juv bre
Antoine Bonifaci:int nic fra
Pepijn Lijnders:liv ned
César Prates/cesar luis prates:rma bre
Rui Faria:mun por
Dorian Dervite/dorian dervite vaussoue/dorian dervitte/dorian pierre dervite:tot fra
Luciano:int bre
Vítor Oliveira/vitinha:om por
Juary/juary dos santos:int bre
Mauricio Taricco:tot arg
Tchen La Ling/tscheu la ling/tschen la ling/ling tshen la:om ned
Alberto Costa/alberto baio:juv por
Charles Fabian Figueiredo Santos/charles fabian:atm bre
Glenn Helder:ars ned
Victor Hugo Santana Carvalho/vitinho:fcb bre
Adrià Carmona:mil esp
Sean Dundee/sean william dundee:liv all
Chinesinho/sidney colonia cunha:juv bre
Federico Bessone/federico bessone luna:fcb arg
Ruben Kluivert:fcb ned
Filipe Teixeira/felipe teixeira/filipe andrade teixeira/filipe teixeira andrade:psg por
Matías Lequi:atm arg
Marcus Diniz:mil bre
Warren Bondo/warren pierre bondo:mil fra
Jayden Braaf/jayden jezairo braaf:mci ned
Arnau Puigmal:mun esp
Tomás Palacios/tiago tomas palacios:int arg
Roberto Trotta:rom arg
David Odogu:mil all
Souza/joao souza:tot bre
Madjer/joao victor saraiva:rom por
Gladstone:juv bre
Ken Monkou/kenneth monkou/kenneth john monkou:che ned
Prince-Désir Gouano:juv fra
Eduardo Tuzzio/eduardo nicolas tuzzio:om arg
Paulo César Arruda Parente:psg bre
José Luis Villarreal/jose villarreal:atm arg
José Dominguez:tot por
Gustavo Costas:ars arg
Luis Gustavo Ledes:fcb por
Jorge D'Alessandro:rma arg
Paolo Fernandes/paolo fernandes cantin:mci esp
David Bettoni:rma fra
Sebastián Méndez/sebastian ariel mendez:fcb ita
Thomás Jaguaribe/thomas bedinelli:rom bre
Yannick Kamanan:tot str fra
Lucas Ontivero/lucas ontiveros/culote:rma arg
Rincón:int bre
Danilinho/danilo veron bairros:rma bre
Christopher Schorch:rma all
Arthur Witty/arthur whitty cotton/arthur witty cotton:fcb esp ang
Louis Wagner/louis auguste wagner/luigi wagner:mil fra
Sixto Peralta:int arg
Gonçalo Brandão/goncalo jardim brandao:juv por
Alef:om bre
Martín Mantovani/martin maximiliano mantovani:atm ita arg
Marcos Aurelio Di Paulo/marcos aurelio:fcb arg
Jack Alderson/john thomas alderson:fcb ang
Pietro Sernagiotto/ministrinho/pedro sernagiotto:juv bre
Leonardo Biagini/leo biagini/leonardo angel biagini:atm arg
Dany Mota:juv por
Frantz Bertin:juv fra
Leandro Fernandes:juv bre
Axel Bakayoko/axel mohamed bakayoko:int fra
René Fenouillère/rene fenouilliere:fcb fra
Rodney Kongolo/rodney nkele kongolo:mci ned
Iselín Santos Ovejero/iselin ovejero:atm arg
Alípio/alipio duarte brandao:rma bre
Willamis Souza/williamis souza/souza:psg bre
Pablo Moreno/pablo moreno taboada:mci esp
Gerardo Bruna:liv esp arg
Lucio Filomeno/lucio alejo filomeno:int arg
Juan Maldonado Jaimez:ars bre
Billy Koumetio/billy dawson koumetio:liv fra
André Luis/andre luis garcia:om bre
Silvano Vos:mil ned
Marco Pellegrino:mil arg
Mahamadou Susoho/mahamadou susoho sissoho:mci esp ang
Juan Eduardo Lescano:rma arg
João Alves/joao resende alves:psg por
Pol García/pol garcia tena:juv esp
Juan Vairo/juan apolonio vairo:juv arg
Jean Carlos Silva Rocha/jc silva/jean carlos:rma bre
Gerrit Keizer:ars ned
Francisco Lojacono/francisco loiacono:rom ita arg
Vágner/vagner rogerio nunes/rogerio nunes vagner:rom bre
Dill/elpidio barbosa conceicao/epildio barbosa conceicao:om bre
Ricardo Noir/ricardo daniel noir:fcb arg
Nahuel Bustos/nahuel lautaro bustos:mci arg
Edgar Pacheco:rma por
Juan Ángel Krupoviesa/juan krupoviesa:om arg
Alfons Groenendijk:mci ned
Leonardo Colella/nardo:juv bre
José Juan Figueiras/jose juan figueras:liv esp
Claudemir Vítor Marques/claudemir vitor/vitor:rma bre
Sotero Aranguren:rma esp arg
Mario Cabrera/luis mario cabrera/luis cabrera/mario:atm arg
Evans Kondogbia:int fra
Daniel Fuzato/daniel cerantola fuzato/daniel cerantula fuzato:rom bre
Geraldão/geraldo dutra pereira:psg bre
Matías Alustiza/chavo/gustavo matias alustiza:rma arg
Ricardo Ferrero/ricardo ferrero porcarelli:fcb arg
Filipe Vilaça Oliveira/filipe oliveira:che por
Jesús Méndez:fcb arg
Douglas Packer/douglas ricardo packer:juv bre
Rubén Oswaldo Díaz/ruben diaz/panadero diaz/ruben osvaldo diaz:atm arg
Godwin Antwi:liv esp
Rolando Zárate:rma arg
Jean Luciano/jean luciano durango:rma nic fra
Armando Miranda:juv bre
David Allison:mil ang
Buba Sangaré:rom esp
Alessandro Longoni:psg ita
Maycon Cardozo:bay bre
Tiago Calvano:fcb bre
Rafael Páez/rafael paez cardona:liv esp
Daniel Kenedy:psg por
Federico Azcárate:atm arg
David Grondin:ars ste fra
Idrissa Touré:juv all
Derek Décamps:mil fra
Francisco Feuillassier/franchu feuillassier/franchu/francisco feuillassier abalo:rma esp arg
Demetrius Ferreira/demetrius ferreira leite:om bre
Belchior/nuno belchior:rom por
Grégory Béranger:fcb fra
Jordy Brouwer:liv ned
Claiton Machado dos Santos:mil bre ita
Jorge Gabrich/jorge luis gabrich:fcb arg
José Ricardo da Silva/china:rom bre
Niccolò Galli:ars ita
Santiago Villafañe:rma arg
Oscar Mena/oscar alcides mena:atm arg
Fabián Caballero:ars arg
Nicolás Ibáñez:atm arg
Edgardo Madinabeytia/madinabeytia:atm arg
Fábio Paím:che por
Alpha Dionkou/alpha diounkou:mci esp
Ivan Franceschini:om ita
Sebastián Cejas/christian sebastian cejas/cristian sebastian cejas:rom arg
Darío Sarmiento/dario ariel sarmiento:mci arg
Diego Rosa:mci bre
Franco Carboni:int ita arg
Gustavo Bartelt/gustavo javier bartelt:rom arg
Yago Santiago:tot esp
Elton Monteiro/elton monteiro almada:ars por
César Gómez:rom esp
Maximiliano Estévez/carlos maximiliano estevez:rma arg
Édson Luiz da Silva:om bre
Nico Hidalgo:juv esp
Rúben Lameiras:tot por
Patricio Toranzo/tres dedos:fcb arg
Filipe Morais:che por
Filipe Gomes Ribeiro/filipe gomes:rom bre
Joachim Fernandez:mil bor fra
Cristian Chávez/cristian gabriel chavez:fcb arg
Martín Cardetti/martin a cardetti/martin alejandro cardetti:psg arg
Francisco Manuel Durán:liv esp
Grégory Thil:rma fra
Pépito Pavon/ignacio pavon:om esp
Pedro Delgado:int por
Bruno Siciliano/bruno carlo siciliano:juv bre
Guillaume Norbert:ars fra
José Maglio/juan maglio/juan felix maglio/juan jose maglio:juv arg
Marco Ferreira:atm por
Iván Rocha/ivan rocha lima/ivan rocha limas:atm bre
Hans Segers:tot ned
Andrés Imperiale:rma arg
Pierre Vermeulen:psg ned
Ramiro Rodrigues Valente/ramiro:atm bre
Stefano Cugurra Teco/stefano cugurra/teco:rom bre
Ramón Cabrero:atm esp arg
Cenk Güvenç:atm all
Emil Walter:fcb all
Marcelo Pitaluga/marcelo:liv bre
Wesley/wesley gasolina/wesley david/david wesley:juv bre
Lucas Copado/lucas copado schrobenhauser/lucas schrobenhauser:bay esp all
Tommy Setford:ars ned ang
João Costa:rom por bre
David Daiber/david santos/david santos daiber:bay por all
Sankhoun Diawara:mil fra
Floyd Samba:mci fra ang all
Paulo Sérgio da Costa/paulo costa:int bor por
Daniel Bessa/daniel sartori bessa:int bre
Gustavo Lazzaretti de Araújo/gustavo lazzaretti:che bre
Tiago Casasola:rom arg
Rafael Zuviría:fcb arg
Oscar Basso/oscar alberto basso:int arg
Saër Sène:bay fra
Gerard Wiekens:mci ned
Hugo Mantel:int all
Filipe Vaz de Azevedo/filipe azevedo:om fra por
José Delfim/delfim teixeira:om por
Agustín Torassa:rma arg
Andrei Frascarelli:atm bre
Antonio Campilongo:rom arg
Carlo Sartori/carlo domenico sartori:mun ita
Edmilson Gonçalves Pimenta:psg bre
Iván Esperón/gregorio esperon:rom arg
José Germano de Sales/germano:mil bre
Cataldo Spitale:rom arg
Mário Tilico:atm bre
Samuel Richard Davies:mil ang
Vincent Weijl/vincent lucas weijl:liv ned
Mateo Nicolau:fcb arg
Ernest Witty:fcb esp ang
Vincent Péricard:juv ste fra
Eulogio Aranguren/eulogio aranguren labairu:rma esp arg
Alessio Innocenti:mil ita arg
Bio/william silvio modesto/williams silvio modesto:fcb bre
Hélder Baptista:psg por
Miguel Ángel Morro:mci esp
Arturo Chini Ludueña:rom ita arg
Bernard Lambourde:che bor fra
Lambert Verdonk:om ned
Vincent van den Berg:ars ned
Alberto Méndez/alberto mendez rodriguez:ars esp all
Moisés Matias de Andrade:psg bre
Walter Rositzky/walter rozitsky:rma all
Piet de Visser:che ned
Iker Pozo:mci esp
Achille Gama Malcher/achille gama:int bre
Danny Hoekman:mci ned
Luís Filipe Fernandes/luis filipe:atm por
Harvey Esajas/harvey delano esajas:mil ned
Aldo Borel/aldo giuseppe borel/borel i:juv fra ita
Renan Wagner/renan guilherme wagner:int bre
Júlio Regufe Alves/julio alves:atm por
Christian Negouai:mci fra
Michel Vonk:mci ned
Marciel Silva da Silva/marciel:rom bre
Juan Mauri/juan alberto mauri:mil arg
Gustavo Hebling:psg bre
Triguinho:fcb bre
Florencio Caffaratti:fcb arg
Alberto Malusci:om ita
Babú:rom bre
Manuel Abreu:psg fra por
Oscar Massei/oscar alberto massei:int arg
Andrés Stagnaro/andre stagnaro/andres armando stagnaro:rom arg
Elmo Bovio:int arg
José Valle/jose valle roman:rom arg
Vitor Huvos/vitor gialorenco huvos:atm bre
Valerio Di Cesare:che ita
Buru:rom bre
Alexsandro da Silva Batista/alexandro:rom bre
Carlos Manuel da Silva Cunha/carlitos:rma por
Matías Nani:rom arg
Fábio Ferreira:che por
Vicente Besuijen:rom ned
Melinho:rma bre
Udo Steinberg:fcb esp all
Severino Vasconcelos/severino vasconcelos barbosa:fcb bre
Stefan Malz:ars all
Mario Desiderio/mario oscar desiderio:rom arg
Iván Peñaranda:mil esp
Álvaro/alvaro valente:atm bre
Marco Ambrosio:che ita
Gabriele Ambrosetti:che ita
Ricardo Xavier/ricardo gomes xavier:juv bre
Giovanni Zarrella/gio/giovanni:rom ita all
Juan Carlos (2006)/juan carlos/javi fernandez/javier fernandez/javier fernandez gonzalez:bay esp
Charles Wallace:fcb ang
Emran Soglo:om fra ang
Edson Rolando Silva Sousa:tot por
Gyliano van Velzen:mun ned
Stéphane Biakolo/stephane biakolo awona:int mon fra
Alexis Ferrante/jonathan alexis ferrante/jonathan ferrante:rom ita arg
Younes Bnou Marzouk:juv fra
Alan Cavalcanti:mil por
Ruben Montoya:fcb arg
Chris Makin/christopher gregory makin:om ang
Eugenio Castellucci:juv arg
Jantzen Derrick/jantzen stuart derrick:psg ang
Julien Brellier:int mon fra
Maurice Bigué:fcb fra
Ricardinho Andrade Alves:juv bre
Bernardo Cos:fcb arg
Nicolás Cambiasso:rma arg
Nicolás Lombardo:rom arg
Aaron Nemane/aaron evans nemane:mci fra ang
Roberto Allemandi:rom arg
Carlos Blanco Moreno:juv esp
Vicente Di Paola:rom arg
Lucas Roggia/lucas ramos roggia:mil bre
Andrea Mancini:mci ita
Cristian Díaz/cristian fabian diaz:atm arg
Emiliano Rey/emiliano juan rey:fcb arg
Rodrigo Marangoni/rodrigo daniel marangoni:fcb arg
Mário Imbelloni/antonio imbelloni:rma arg
Daniel Fagiani:atm arg
Pablo Santillo/pablo ariel santillo:fcb arg
Pablo Saucedo:fcb arg
José Valdivieso:atm arg
Jérémy Hélan:mci fra
Miguel Ángel Pantó/michelangelo panto/panto:rom arg
Vasco Faísca:int por
Héctor Jesús Martínez/hector martinez:atm arg
Aboubacar Fofana/aboubaka fofana:juv fra
Cléo Hickman:fcb bre
Noah Raveyre:mil ste fra
Yanis Massolin:int fra
Issiaka Kamate:int fra
Noah Codjo-Evora:bay fra
Enzo Kana-Biyik:mun fra
Chedric Seedorf:mil ned
James Squair/james squire:juv ang
Lucídio Batista da Silva/cabecao:fcb bre
Frank Albert Allack/frank allack:fcb ang
Willem Korsten:tot ned
Carlos Guerini:rma arg
David Páez/david paez picon:fcb arg
Jorge Humberto/jorge humberto raggi:int por
José Ferdinando Puglia/puglia/jose pugliese fernando:juv bre
Leandro Alves da Cunha:psg bre
Carlos Medrano:fcb arg
Ludwig Norbert:tot fra
Eduardo María Schilling Monfort/eduardo schilling:fcb all
Samuel Jennings/sam jennings:om ang
Alberto Cerioni/alberto paolo cerioni/pablo alberto cerioni:int arg
Amaro Viana Barbosa:juv bre
Anselmo Pisa/anselmo hugo pisa/pisa ii:int arg
Francisco Providente/francisco provvidente:rom arg
Roger Tamba M'Pinda/roger tamba:juv fra
Juan Rizzo/juan salvador rizzo:int arg
Mark Tullio Strukelj/mark strukelj:rom ita ang
Teófilo Juárez:atm arg
Víctor Pozzo/victor jose pozzo:int arg
Antonio De Mare:juv arg
Cristián Chaparro:fcb arg
Giuliano Maiorana/jules maiorana:mun ita ang
Osvaldo Peretti:rom arg
João Paulo Fernando Marangon/joao paulo marangon:rom bre
Juan Andrés Gómez:atm arg
Davi Machado dos Santos Araújo/davi araujo:fcb bre
Mathieu Moreau/mathieu christian moreau:int fra
Paul Glatzel:liv ang all
Björn Hardley/bjorn bryan hardley:mun ned
Marc Jurado:mun esp
Melkamu Frauendorf:liv all
Sami Tlemcani:che fra
Clinton Nsiala/clinton nsiala makengo:mil fra
Guido Della Rovere:bay ita
Adin Ličina:juv all
Jan Oliveras:rom esp
Ismeal Kabia:ars ned
Pedro Felipe:juv bre
Marcel Bout:mun ned
Guilherme Appelt Pires:juv bre
Ben Greenhalgh/ben james greenhalgh:int ang
Ary Patusca:int bre
Matías Cenci:atm arg
Stanley Charles Harris:fcb ang
Nicolas Desenclos:int fra
Sebastian Kneißl:che all
Pedro Pascual Ros:fcb arg
Armando Bianchi:psg ita
Tiago Dias:mil por
John Savage/gordon thomas savage/jim savage:juv ang
Franco Ponzinibio/ponzinibio ii:int arg
Félix Demaría/felix de maria:int arg
Juán Landolfi/juan agripino landolfi:int arg
Alonso Piola:int bre ita
Eduardo Anzarda:rma arg
Loïc Lumbilla:int fra
Mirko Ranieri:tot ita
Pedro Guiberguis/pedro alberto guiberguis:fcb arg
Samir Lacheheb/samir amar lacheheb:int fra
Hernst Marktl:int all
Wellington Pinto Fraga:int bre
Lenny Borges:mil all
Jean-Claude Ntenda:juv fra
Franco Vezzoni:int arg
Salah-Eddine Oulad M’Hand:ars ned
Bryan Goncalves/bryan moreira goncalves:om fra por
Ernesto Candia:atm arg
Huberto Giménez/uberto gimenez:fcb arg
Otto Maier/otto maier zeuner:fcb esp all
Arthur Meille:juv fra
José Luís Páez:fcb arg
Roberto Alarcón/ricardo roberto alarcon:om arg
Romolo Boglietti/boglietti ii:juv arg
Elisio Gabardo:mil bre
John Roberts/john robert roberts:mil ang
Ángel Liciardi:fcb arg
Ezequiel Mastrolía:fcb arg
Roberto Demus:fcb arg
Luan Capanni:mil bre
Luca Percassi:che ita
Luca Scapuzzi:mci ita
Tiago Henrique Gonçalves:int bre
Pedro Ruiz Delgado/pedro ruiz:om esp
Hermenegildo García Verde:atm arg
Juan Gómez:atm arg
Dylan Alexis Romney:int fra
Henry W. Brown:fcb ang
Justin Oboavwoduo:juv ang
Wellity Lucky Omoruyi:liv esp ang
Benê:fcb bre
Mauro Bandeira:ars por ang
Ricardo Solbes:rom arg
John Henry Ball:fcb ang
Louis Mouquet:psg fra por
Álex Pérez/alejandro perez adam:int esp
Victor Musa:mun esp ang
Jorge Vital:mun por
Bocar Djumo:int por
François Menno Knoote:mil ned
Mariano Pedro de Roma Bori Viaud:fcb arg
Roberto José Battaglia/jose battaglia/roberto battaglia:juv bre
Alberto Corazza:om ita
Toon Effern:che ned
Virgilio Da Costa Neves:fcb por
Kévin Debris:atm fra
Stéphano Bistolfi/stefano bistolfi:om fra ita
Thomas Francis Pritchard/tommy pritchard:om ang
Luis César Carniglia:mil arg
Vicente Arnoni:mil bre
Ítalo:int bre
Adalberto Rodríguez:atm arg
Antonio Garabal:atm arg
Dante Lugo:atm arg
Marcelo Mosset:fcb arg
Denis Franchi:psg ita
Armando Monteiro:psg bre
Jorge Luís Sena:atm bre
Marcel Lavinier:tot por ang
Carlos Gerardo Russo:fcb arg
Julius Müller:fcb all
Charles Hereford:fcb ang
Miguel Molina/miguel molina hidalgo:ars esp
Eduardo Schilling:fcb all
Carlos Rovira:fcb arg
Ricardo José Rodríguez:atm arg
Mario Rubén Quiroga:fcb arg
Diego Alarcón:fcb arg
Carlo Migliaccio:om ita
Diego Gastón Herrera:rom arg
Hugo Rubini:juv arg
Johann Ferdinand Mädler:mil all
José Ponzinibio/jose carlos ponzinibio/ponzinibio i:mil arg
José Spirolazzi:mil ita arg
Miguel Ángel Longo/miguel angelo longo:juv arg
Salvador Calvanese/salvatore calvanese:juv arg
Claudio Da Silva:fcb bre
Cristian Bardaro:fcb arg
Ricardo Fernandes:che por
Óscar Raúl González Pentinto:atm arg
Raúl de Loredo Juárez:fcb arg
Paulinho (1997)/paulinho:liv por
Fernando Krýgk:rom por`;
// Carrière quiz : clubs dans l'ordre chronologique (Wikipédia). rang du joueur:clubs
const CLUBSQ=`Paris SG|Barcelone|Real Madrid|AC Milan|Inter Milan|Marseille|Chelsea|Arsenal|Juventus|Monaco|Bayern Munich|Manchester United|AS Roma|Manchester City|Lyon|Atlético de Madrid|Liverpool|Tottenham|FC Séville|Ajax Amsterdam|Valence|Lille|Dortmund|West Ham|Benfica|Bordeaux|Galatasaray|Naples|Villarreal|Fiorentina|Fenerbahçe|Leverkusen|Saint-Étienne|Porto|PSV Eindhoven|Rennes|Everton|Newcastle|Boca Juniors|Nice|São Paulo|Aston Villa|Lens|River Plate|Sampdoria|Lazio Rome|Sporting Portugal|Parme|Fulham|Real Sociedad|Schalke 04|Werder Brême|Nantes|Crystal Palace|Feyenoord|Olympiakos|Udinese|Sunderland|Genoa|Espanyol Barcelone|Corinthians|Flamengo|Newell's Old Boys|Montpellier|Wolfsburg|Mönchengladbach|Hambourg|Lorient|Grêmio|Toulouse|Watford|Beşiktaş|Betis Séville|Atalanta Bergame|Santos|Metz|Auxerre|Southampton|Saragosse|Trabzonspor|Hertha Berlin|Bastia|Sochaux|RB Leipzig|Fluminense|Caen|Majorque|Le Havre|Glasgow Rangers|Francfort|Strasbourg|Wolverhampton|Getafe|Torino|Los Angeles Galaxy|Dinamo Zagreb|Istanbul Başakşehir|Guingamp|Palerme|Stoke City|Al-Hilal|Atlético Mineiro|Bâle|Bolton|West Bromwich|Côme|Troyes|Celta Vigo|Nottingham Forest|Athletic Bilbao|Athletico Paranaense|Cagliari|Standard de Liège|Celtic Glasgow|Racing Club (Argentine)|Hellas Vérone|Al-Nassr|Argentinos Juniors|Al-Ittihad|Cruzeiro|Leeds|Leicester|Brescia|Anderlecht|Internacional|Stuttgart|Panathinaïkos|QPR|Spartak Moscou|Malaga|Osasuna|Brighton|Portsmouth|Pescara|Inter Miami|New York Red Bulls|Groningue|Salzbourg|Vissel Kobe|Independiente|Eibar|Reims|Cardiff|Al-Shabab|Hajduk Split|Brentford|Blackburn|Zénith St-Pétersbourg|Gérone|Middlesbrough|Hoffenheim|Mayence|Al-Arabi|Burnley|Empoli|Djurgården|Cannes|Levante|Nancy|Brest|Tours|Los Angeles FC|Swansea|Le Mans|Montréal|Al Jazira Club|Anji Makhatchkala|Antalyaspor|Vicence|Vasco de Gama|Colo-Colo|Palmeiras|Birmingham|La Corogne|Al-Duhail|Vélez Sarsfield|Elche|Rubin Kazan|Servette Genève|Estudiantes|Alavés|Botafogo|Nuremberg|Bournemouth|Orlando City|Salernitana|Shanghai Shenhua|Genk|Rosario Central|Monza|Qatar SC|Cerezo Osaka|Peñarol|Bologne|Juventude|AEK Athènes|Sparta Prague|Albacete|Dijon|Valladolid|Reading|Paris FC|Bari|Valenciennes|Club Bruges|Heerenveen|PAOK Salonique|Rayo Vallecano|Lokomotiv Moscou|Shakhtar Donetsk|Venise|Hebei Fortune|Rio Ave|Al-Ahli|Pisa|Charlton|Vitesse Arnhem|Sassuolo|Toronto|Chievo Vérone|Grasshopper Zurich|Amiens|Willem II|Santander|Pérouse|Preston|Inter Zaprešić|Boulogne|Nacional (Uruguay)|Grenoble|Istres|Chicago Fire|New York City FC|Nîmes|Millwall|Al-Ahli Doha|Pumas UNAM|Lecce|Cologne|Al-Gharafa|Boavista|Al-Ahli Dubaï|Châteauroux|Delhi Dynamos|Kaiserslautern|Étoile rouge de Belgrade|Guangzhou Evergrande|Al-Ettifaq|Cesena|Adana Demirspor|AZ Alkmaar|Al-Sadd|Toulon|Estoril Praia|Padoue|Plaisance|Hanovre|Brøndby|Utrecht|Augsbourg|RKC Waalwijk|Aris Salonique|Arles-Avignon|Racing Paris|Basconia|Fatih Karagümrük|San Lorenzo|Defensa y Justicia|Cremonese|América Mineiro|Twente|Sion|Grenade|Al-Rayyan|Universidad Católica|Angers|Nimègue|Las Palmas|Go Ahead Eagles|Alès|Martigues|Monterrey|Mumbai City|Pune City|Leganés|Górnik Zabrze|Dynamo Kiev|Reggina|Beveren|Metalurh Donetsk|Gijón|Fréjus|Goa|Perth Glory|Vitória Bahia|Hull City|Saint-Pierroise|Club América|Nagoya Grampus|Sivasspor|Coventry|Marítimo|Millonarios|Western Sydney Wanderers|Melbourne Victory|FC Tokyo|Al-Nasr Dubaï|Persib Bandung|Derby County|Livourne|Vitória Setúbal|Alverca|Shanghai Port|Banfield|Figueirense|Union Berlin|Monts d'Or Azergues|Ajaccio|De Graafschap|Apeldoorn|Swindon Town|Ipswich|Tianjin Tianhai|Guimarães|Chivas Guadalajara|Chennaiyin|Atlas|Club León|Kashima Antlers|Avaí|Midtjylland|Sharjah|Atlético Nacional|Laval|Aalesunds|Kasımpaşa|Arta/Solar7|Messine|Huelva|Real Oviedo|Antwerp|Sheffield United|Rosenborg|San Jose Earthquakes|Panionios|Crotone|Munich 1860|Charleroi|Clermont|Huracán|Niort|Sienne|Young Boys Berne|Barnsley|Ancona|Évian|Dalian Aerbin|Gueugnon|Partizan Belgrade|Högaborgs|Helsingborgs|Chieti|Columbus Crew|Grêmio Osasco Audax|Ascoli Calcio|Wigan|Chiasso|Almería|Sparta Rotterdam|Heracles Almelo|Dnipro|FC Séoul|Malmö|Querétaro|Los Angeles Aztecs|Washington Diplomats|HŠK Zrinjski Mostar|Delta Warsaw|Znicz Pruszków|Lech Poznań|Al Mokawloon Al Arab|Phoenix Rising|Bong Range United|Mighty Barrolle|Invincible Eleven|Africa Sports d'Abidjan|Tonnerre Yaoundé|Bryne|Molde|Leyton Orient|Norwich|Dorados de Sinaloa|Danubio|Platense|Hércules|Baniyas|Bahia|Marsala|Sagan Tosu|Konyaspor|LASK|Kitchee|Qingdao Huanghai|Melbourne City|Excelsior (Réunion)|Pedrabranca|Wadi Degla|Differdange|Cobreloa|União São João|Chmel Blšany|Chemnitzer|Fortaleza|Pafos|Deportivo Saprissa|Al Qadsiah|Stuttgarter Kickers|Orange County Blue Star|Benevento|Instituto Córdoba|Neom|Kouban Krasnodar|Yverdon-Sport|Kayserispor|Club Olimpia|Spartak Subotica|VV Noordwijk|Libourne-Saint-Seurin|Dynamo Moscou|Apollon Limassol|Athens Kallithea|St. Lucia|INF Vichy|Lège-Cap-Ferret|Den Bosch|Marsonia|Zagreb|Cerro|Centro Recreativo Porongos|Al-Orobah|CFR Cluj|Palm City|Lanceros Boyacá|Dinamo Tbilisi|Rustavi|Dinamo Batumi|Sabail|Zurich|Pogoń Szczecin|Pyunik|Estrela da Amadora|Aktobe|Torpedo Kutaisi|Manisaspor|Herzogenaurach|Paços de Ferreira|Leça|Nacional Madère|Roeselare|Tigres UANL|Talleres de Remedios de Escalada|Salgueiros|Haarlem|Treviso|Novara|CSKA Sofia|Kerala Blasters|Kifisia|Portland Timbers|Željezničar Sarajevo|Teplice|Ústí nad Labem|Sint-Truidense|Urawa Red Diamonds|Liefering|Oriente Petrolero|Kawasaki Frontale|Criciúma|Villa Nova Atlético Clube|Sona|Tre Penne|Esbjerg fB|AlbinoLeffe|CSKA Moscou|Kjøbenhavns Boldklub|Al-Wakrah|APOEL|Rollon|Excelsior|Louhans-Cuiseaux|Oxford United|Sheffield Wednesday|Rotherham United|Fribourg|Kolubara|Košice|Rozwój Katowice|Strømsgodset|Krasnodar|Júbilo Iwata|Shrewsbury Town|Tranmere Rovers|Blackpool|Dalian Professional|Farul Constanța|Sportul Studențesc București|Steaua Bucarest|Northampton Town|Copenhague|Tampa Bay Rowdies|Royal Excelsior Virton|Krasava ENY Ypsonas|Osijek|Ponferradina|Talleres de Córdoba|Gladsaxe-Hero Boldklub|Hvidovre|Estudiantes de Buenos Aires|Maidstone United|Al-Fayha Club|AIK Solna|Mulhouse|Abha Club|Fortuna Sittard|Barranquilla|Atlético Junior|Accra Hearts of Oak|El Jaish|Ittihad Club|Westerlo|Muri|Sport Club Corinthians Alagoano|CRB|Omonia|AEL Limassol|Råå|Aves|Karlsruhe|Diriyah Club|Zulte Waregem|San Diego Sockers|Renato Curi|Fafe|Barnet|Reggiana|Yokohama Flügels|Sydney|Kickers Offenbach|Maccabi Marseille|Besançon|Umm Salal|Al Kharaitiyat|Joué-lès-Tours|Vilnius|ŁKS Łódź|Bragantino|Sanremese|Levski Sofia|Erzurumspor|Charlotte Independence|Elazığspor|Kilmarnock|Inter Turku|Borneo|Vejle Boldklub|XV de Jaú|Ceará Sporting Club|Braga|DAV Santa Ana|Independiente Medellín|Čukarički|OFK Belgrade|Vaduz|Poitiers|Orléans|Avranches|Quevilly-Rouen|Arminia Bielefeld|Al Raed|Ferencváros|Liaoning|Santa Clara|CU Micaelense|Salamanca|São Roque|Al Bidda|Al-Shamal|Ankaragücü|Häcken|Limonest Saint-Didier|Uerdingen|Niki Volos|Cordoue|Xinjiang Tianshan Leopard|Extremadura|Deportivo Wanka|Alianza Lima|Brasiliense|Queen's Park|Dundee United|Modena|Osnabrück|Portuguesa|Žilina|ViOn Zlaté Moravce|Wattenscheid|Darmstadt|Sambonifacese|Notts County|Luton Town|Kaisar|SPAL|Bhayangkara Presisi Indonesia|Lokeren|K. Patro Eisden Maasmechelen|Vålerenga|Cadix|Düsseldorf|Hertha Zehlendorf|Al-Shahania|Esporte Clube Santo André|Sport Recife|Trelleborgs|Cortuluá|Deportivo Cali|Club Plaza Colonia de Deportes|Charlotte|Palmaflor|Carl Zeiss Jena|Tenerife|Ribeirão|Ituano|Oita Trinita|Badalona|Stella Club d'Adjamé|Ufa|Winterthur|Heartland|Ferro Carril Oeste|America Rio|Avellino|Yokohama F. Marinos|Ross County|Honvéd Budapest|Žalgiris|Macarthur|Sanfrecce Hiroshima|Sedan|Sintrense|Fátima|Southport|Coritiba|Bursaspor|Molenbeek|Emirates Club|Lokomotiva|Concordia Knurów|GKS Tychy|Triestina|Tiefenbach|Greuther Fürth|Doncaster Rovers|Sabah|Pula Staro Češko|Šibenik|PaPe|Kuusankosken Kumu|MYPA|Houston Dynamo|Rentistas|Boston River|Zavrč|Koper|Red Star|Cartagena|Sabadell|Emmen|Huracán de Tres Arroyos|Roda JC Kerkrade|Çaykur Rizespor|Gazélec Ajaccio|Ulsan HD|Borgosesia|La Gantoise|Marbella|Bohemians|Rostov|ASEC Mimosas|Akhisarspor|North East United|Semen Padang|Eintracht Braunschweig|Logroñés|Alemannia Aachen|Hrvatski Dragovoljac|Pizzighettone|Gaziantep|Amed|Sakaryaspor|New England Revolution|Fath Union Sport|Holstein Kiel|Charlottenburg Berlin|Persepolis|Miami Dade|Aldershot|Colchester United|Ternana|Belasica|Spezia|Virtus Lanciano|Sutjeska Nikšić|Beijing Guoan|Cape Town Spurs|Bidvest Wits`.split('|'),CARR=new Map(`7:1.0.134 230:46.11.2.8.11.116 232:156.25.8.2 8:74.1.0.100.74 684:117.38.1.27.18.62.38 9:9.0.2 1:11.225.2.94.3.0 95:14.2.118.100 0:372.19.8.4.1.3.0.11.94.3 181:9.8.7.1.135.7 231:119.34.1.4.2.3.60 2:68.0.1.3.61.101.373.84 11:47.8.0.8.47 209:11.8.11.8.9 257:49.15.1.15.184 3768:19.1.374.375.157.19.54 3769:158.32.8 346:95.376.226.17.2.3 150:227.279.159.75.26.5.10.29.185 256:228.136.19.16.1.15.228.68.134 442:229.230.160.63.160.7.6.3.161.21 76:35.22.1.0 97:39.14.17.161 370:50.51.2.7.30.96 274:377.378.379.22.10.1.231 477:380.102.6.29.12.16.79 400:23.162.6.13.232 351:42.2.11 141:76.280.5.25.63.233.120.11 149:163.97.5.6.186.26.6.164.381 354:21.6.2 251:40.3.2.3.184.40 31:382.383.384.385.386.9.0.3.6.13.5.165 140:52.5.25.8.6.20 383:54.7.11.30.54 409:387.388.137.22.13 507:17.389.234.390.121.10 10:18.2.0.18.281 184:9.47.8.1 883:1.122.12.122.235.391 3:0.7.2.0.16.13.30.103.6.186.8.104.282 19:392.98.27.0.11.20.38 182:393.9.8.394.395.43.62.283 202:7.1.6.9.105 347:77.17.2.17.161 405:187.6.51.64.13.27 6:188.24.2.11.0.8.24.188 61:396.18.1.8.0.40.1.236 93:9.21.14.1.9.55 161:397.189.39.9.11.8.5.23 246:136.34.6.2.10.136 496:75.137.77.16.10.116 3776:227.85.121.6.118.30 94:14.1.237.21 323:15.16.6.3.15.398 237:2.284.86.1.4.166.6.36.44.167.399.190 280:11.78.1 451:238.10.238.7.4.26.138.167.285 151:5.7.13.18.167.23.123 286:139.15.13.1 243:156.3.7.8.4.13 426:123.6.104.36.11.4.6.4.12.27.30 252:49.140.16.2.10 284:11.41.1 318:187.6.15.2 470:286.3.6.3.286 115:80.66.13.10.14.185.400 145:69.5.9.11.5.52 340:139.11.28.15.4.124.191.192.282.401 553:168.29.8.3.193.4.122 173:21.125.10.4.5 248:19.2.4.26.39.239 349:10.31.2 554:122.4.287.122.3.8.232 15:0.69.8.5.3 16:106.32.0.8.134 223:288.289.55.9.1.13.55.402 255:290.78.20.1.15.232.403.138 603:404.52.32.21.5.23.5.169 14:52.5.107.2.6.0 56:0.8.10.116 162:291.21.20.3.18.5.30.240.106 241:27.47.4.8.2.8.241 4:405.194.84.3.0.6.84.33.84 102:242.97.14.6.79.75.243.406.407 139:52.5.3.6.239.190 148:141.75.5.7.28.41.292 166:408.56.170.43.1.7.11.4.5.4.56.18.164 195:14.9.11.18.195.281 239:409.101.171.4.2.30.60.166.243 443:410.196.35.6.7 471:411.244.31.10.6.31 69:2.22.4.0 75:15.10.0 147:85.5.6.7.17.293 203:25.9.2 362:172.22.2 797:25.18.1 885:15.11.29 5:294.24.6.0.6.7.61.412.413 62:414.197.157.2.0.108.62.236 82:21.0.12.1.36.41.0 169:198.21.9.32.22.7.1.6.5.415.5.173 189:416.125.4.9.17.10.44.17.417 2658:87.5.53.5.35 233:46.1.2.4 244:16.2.37.11.99 350:40.2.33.11.134 393:76.7.13.418.164 450:142.7.108.142.8.88.39.142.236 763:419.98.8.12 784:102.50.18.1.18.143.144 827:66.31.17.161 3774:84.2.55.84 30:0.88.49.36.7 54:14.5.37.295.39.0.35.199.25.21 92:63.27.233.32.76.1.5.4.11 96:14.7.14.420 117:102.10.4.99.16.14.231.102 153:76.16.5.57.126.45.127.239.421.81.296.422 188:75.9.7.13.2.17.53.96.423.424 531:25.109.10.5.10 884:47.12.3 3794:200.53.10 3822:97.160.67.7.25 3827:69.37.17.70.52.70.126 183:9.7.1.6 278:20.13.1.0 469:43.47.45.4.6.3.4.58.47 583:245.425.128.11.4 886:19.8.48.11.426 52:82.9.12.0.3.25.167.297.201.287.202 110:34.11.14.1.15.60 133:35.3.25.14.35.198 135:427.5.428.14.30.55.429.430.431 143:432.203.204.5.3.10.25.97.296.433 165:32.7.32.39.5 307:121.36.1.17.298 378:74.2.13.74.3.74.246.101.299.96 520:22.10.22.34.89 887:57.300.16.247.19.145.6 3775:20.140.107.13.49 33:229.90.9.0.4.244.103.146.135 112:87.14.2 247:434.205.34.11.2.66.129 268:4.169.59.16.1.10.41.174.169.74 272:170.31.8.10.1.4.61.110.170 322:435.436.95.64.10.15.8.174.3 329:28.15.13.1 353:43.2.27.8.3.6.134 369:125.2.8.80 387:38.60.23.11.13.8.38.186.38 396:16.13.6.7.54 430:10.11.231 589:437.228.28.15.4.111.101.175.438 596:21.37.7.25.32.203 3777:301.33.2.71.33 3850:32.6.32.99.36.23.439.440.441 109:95.226.14.77.16.147.14.206 191:442.43.33.15.9.11.6.26.207.302 199:85.9.15.148.176 204:191.137.16.77.9 314:1.28.16.27.10.27.3.41.45.28.105 425:20.6.11.26.138.303.304 519:10.22.10.22.12 582:305.248.4.26.5.305 595:21.37.0.53.306.32 608:0.21.3 682:443.444.208.177.445.27.0 3786:50.64.0.24.235 71:3.0.13 81:0.42.81.28.2.48.23 101:81.14.6.2.3.126.307.446 156:130.5.6.15.18 159:87.5.9.13.67.447.448 210:1.131.9 287:1.11.112.149 385:449.289.209.22.11.7.12.4 719:124.12.16 871:35.25.7.14.35.5.75.52 940:76.7.5 3778:136.113.77.16 3779:46.11.46.30.20.45.46.184.210.304.249.450.451 3863:52.44.2.149.55.178.81 18:44.4.0.26 51:0.16.53.63.452 53:87.6.7.132.2.166.208.5.165.0 55:0.83.6.3.83 77:52.227.89.0.8.17.8 254:26.453.15.1.96.26 258:43.60.23.16.1.211.179 441:7.53.6.12.94.308 453:19.4.7 522:65.10.4.10.135.454 574:21.16.21.64.3.108 888:455.33.91.16 889:309.8.29.161 908:82.83.16.2 152:5.7.3.7.53.92 193:33.456.310.311.6.2.9.312 285:7.145.12.8.1 368:212.24.457.78.212.2.9.46.212 508:82.458.204.22.64.4.10.17.144.34 655:229.81.5.37.5.459.56.42 896:114.250.44.9.11.210.38.117 2655:62.59.0.25.59 3780:460.313.4 3781:314.150.16.213.251 87:67.7.80.5.45.30 197:24.9.13.2 253:2.173.16.2.23 259:60.311.461.33.1.6.84 321:2.8.2.6.15.8.3.26.105.284 488:462.54.34.3.44.6 537:32.9.10 556:4.463.214.202.8.3.8.315.30 723:76.12.3 3782:464.56.44.46.11 13:1.15.58.4.0 44:14.9.1.12.0.9.67.316 194:465.31.17.11.48.9.206.466 224:252.9.317.14.18.7.81 250:34.318.319.205.19.2.3.50.19.50 297:19.3.1.37.20.34.21 420:23.320.172.17.11 429:70.41.11.4.41.36.321 436:19.17.4.145.11.64 547:151.31.6.64.22.48.128 548:112.24.147.322.22.15.148.39 828:31.2.92 2665:90.77.11.36.39.303.467 3798:323.46.35.120.1 234:290.2.1 324:180.2.49.3.100 367:324.11.2.31.23.18.94.324 386:35.4.11.7.51.468.325 392:156.7.13.96.178 406:469.470.471.64.13.12.4.30.29.50 431:191.22.11.22.71.78.206.472.191 607:46.21.3.26 951:76.5.88.9.473 3784:65.1.148.19 3805:133.0.152.174 74:86.2.86.59.0.41.30 78:14.0.16 186:326.9.1.135.327.115.326 355:10.150.2.56 446:31.6.7 678:20.92.2.27.28.214 808:175.214.18.15.4.45.15.114 3848:474.137.83.10 3915:112.33.13.20.36.20.32.253.475 34:61.40.20.40.328.0.3.40.3 107:32.106.14.162.5.26.100.26.476 187:119.9.4.13.12.329.477.478.479.480 200:35.9.6.3.9.27.3.67.206 201:58.254.3.9.12.186.12.58 240:19.44.2.4.3.181 249:19.66.2.17.66.72.330.481 281:182.22.13.1.13.26 423:75.37.48.11.36.17.57.45 555:255.482.115.47.73.8.3 3787:256.51.7 3857:82.97.65.4 99:75.14.12.8.1.71.331.483 146:25.3.1.5.25.172 211:46.17.10.9 235:484.257.45.8.1.2.138.19 330:43.13.43.15 356:125.12.6.2 697:332.39.7.27.116.332 801:20.129.2.18.72 3783:19.78.3.19 3789:258.54.16.30.54 3790:44.20.7.50.157 70:54.34.37.16.0.12.247.118 72:24.10.162.21.0.12.24.126 84:43.1.9.18.2.24.129.55.115.43 90:90.67.0.18.15.20.90 121:52.41.32.29.12.5.14.152 138:333.90.6.5.251.485 185:334.9.16.12.48.486.243.334.325.487 292:1.10.16 303:46.1.33.4.6.71.241.33.71.335.323 598:54.488.6.21.80.181.336 638:489.87.81.42.14.25.5.23.35.215.158 721:62.43.38.29.12.4.152 722:40.78.194.171.12.3 894:7.490.491.492.91.92.200.41.6 1031:69.1.50.39.23.42 1032:90.9.3.18 3785:136.19.34.1.54 3935:7.67.493.215.20.28.52 58:9.0.48.240.307 104:32.14.15.0 120:494.495.6.216.24.6.11.12.35.14.217 164:496.285.31.259.19.27.5.8 179:42.18.9.4.20.15.5 213:201.141.9.6.41.23.53 267:19.260.7.1.12.138 296:158.18.1.17.41.15.24 360:497.2.205.216.49.7 384:11.225.57.7.70.131.6 444:60.209.166.6.7.60.48.55.48.68 597:288.163.21.7.12.211.47.79.261 615:63.262.37.5.32.498.63.21.55.52 630:52.0.21.81 635:87.76.88.37.8.14.126 720:60.12.0 738:330.98.64.12.21.30.18.73.3 892:337.8.4.499 895:500.13.501.502.172.93.23.153.113 910:123.9.121.41.11 911:19.12.48.9.77.36.19 3791:61.4.127.218.24.61 3792:28.338.28.129.7.28.251.339 3947:32.121.6 63:78.109.11.0.109.38.78 66:38.219.12.154.147.0.8.12.38 86:66.182.151.50.99.0.10.135 196:9.15.503.15.143 198:2.9.16.118.79 236:504.505.506.2.122.1.26 335:19.15.77.17.174.340 348:95.4.2.6.13 397:120.320.37.41.13.16.131 407:341.507.17.341.127.41.13.3.153 408:50.13.10.26 455:50.3.22.7.125.7 463:220.21.45.8.7.259 465:7.172.57.8.64.108.342.508 466:23.6.16.21.23.41.300.509 481:125.83.6.83.17.343 549:510.204.0.22.79.21.57 568:3.8.14.154 680:72.176.27.0 897:2.18.28.20.28.20.210.344.511 2684:5.53.97.69.25.26 3793:110.209.13.110 32:252.263.159.0.37.17.41.36 43:87.14.25.3.0 68:12.345.20.0.3 114:11.14.96.181 283:24.15.6.1.6.3.116 288:170.49.1.13.72 341:62.59.15.16.62.192.62 375:512.95.18.2.7.23.346 448:264.109.513.199.6.2.183.7 462:196.22.7.196 495:10.31.16.8.22 535:347.112.5.13.66.10 539:160.348.56.12.10.8.174.265 753:514.349.98.0.12.176.190 766:14.12.118 851:102.65.7.31.57 861:59.2.31 1084:350.67.0.14.39.221 3795:175.33.20.101.13.24.43 3796:40.124.6.312.40 3801:114.58.78.58.4.114 3893:69.97.12.103.56.351.337 98:221.14.17.14.27.26.39 128:48.113.14.15.247 175:50.7.50.5.73 208:178.352.65.8.6.9 269:1.12.3.19.99.151.180.164.138 282:24.20.4.8.13.10.1.100.1 389:515.516.257.11.46.41.13 391:7.13.16.113 394:171.13.7.1 432:22.11.22.6.41 509:264.109.8.18.162.17.27.56.140 676:517.266.27.0.211 758:518.48.11.12.519 899:124.3.60.40.6.28.322.40.184.40 901:353.36.13.4 902:520.22.222.49.37.16 903:43.267.24.6.13 929:98.268.354.0.18.130.93.58.29.265.98 943:14.90.0.25.521 3802:38.1.28.38.117 3803:222.19.1 3804:269.84.70.36.17 3839:244.89.0.89.201 60:40.0.17.40 67:92.18.0.46.91.152 157:13.37.127.5.153.88.153 158:112.5.6.22.20.53.71.30.26.89.522 212:9.6.27 225:9.5.146.262.355.262 260:523.34.1.10.3.34 263:54.260.88.7.1.54 289:1.6.12.45 376:58.3.2.4.6.9.12.47 498:524.525.33.16.10 499:29.8.16 563:56.132.4.57.3.118.133.173.197.526 636:5.67.42.18.1.356.20.12.527 652:87.5.158.85.108.42.35 844:0.345.31.41.528.31 875:194.21.347.112.65.10.64.39 880:319.270.17.104.9.123.96.529.112 930:144.176.9.3.128.73 1109:14.12.97.35.86.223 2697:87.357.0.356.25.352.271.530 3806:50.8.208 3807:34.1.50.55.99.34 3808:46.91.12.73 3809:179.128.46.11.179.38.114.179 3856:33.91.0 25:62.199.46.0.11.2.5.12.62 160:531.532.150.10.64.5.30.116.40.110 205:358.29.13.4.18.9.80.55.533.534 293:140.92.131.6.2 301:359.360.54.113.1.360.11.535.359 379:202.12.2.44.3.4.47.44 398:13.6.103.16.104.79.293 467:240.536.33.16.6.30 478:22.6.3 514:95.226.13.17.31.208 571:537.66.31.3.4 594:21.41.36.0.36.538 662:42.539.65.22.34.123.42 751:14.12.18.272.348 854:333.63.83.0.31.57 864:31.343.94.10.36.94.327.540 872:541.361.224.98.4.14.8 890:105.168.224.8.3.115 904:19.136.11.19.10.148 1142:9.39.8 3810:24.542.29.3.24 3923:82.69.20.1.46 300:19.3.8.1.4.17.19.53.543 344:46.33.15.24.5.544.3.23.15.545 366:22.54.2.16.22.51.167 415:43.10.129.13.59.129 433:19.8.10.11 452:7.104.51.10.150 540:68.209.10.8.10.68.94.84.546.219 618:24.20.1.36.21.362 729:547.346.51.12.5.31 735:61.4.29.47.4.40.61.12.60.110 739:38.2.12.20.175.38.175 746:63.37.12.14.230.548 1079:21.549.159.42.0.23.0.35 1147:279.76.9.47.4.58.5.273.550.551 1148:63.17.0.50.249.141.75 1153:263.230.5.27.44.47.59 3812:117.131.117.38.16 17:8.115.36.0.8.29.105 46:552.160.357.0.37.13.132.36.183 116:61.3.14.23.61 172:11.92.5.30 276:6.65.1 320:314.173.15.6.15.61 371:139.43.2.4.121.55 427:6.216.308.11 458:77.7.16.71.113 461:130.22.37.49.7 517:363.553.554.555.60.17.246.1.246.213.60 612:0.63.21.29.105.201 690:93.29.361.364.44.56.27.8.93.44 706:133.8.56.18.26.27.12.9 948:56.8.127.5.111.30.61.274.139.170 952:363.110.14.37.7 953:179.49.63.28.19.5 1096:9.5.14.5 1165:69.113.53.121.42 2710:35.177.4.57.32.55.104.85.556 3815:130.129.7.49 3869:19.12.83.39.20.183 4016:25.67.11.37.166.365.557.558.559 4019:156.25.23.2.560.25.561.562.563.291 21:0.5.57.26.45.52 85:141.564.0.89.16 105:565.40.14.1.28.171.78.566 106:567.24.6.14.8.15 180:197.78.2.9.16.20.5.568 207:7.149.141.9 264:105.202.8.1.3.366 352:269.74.33.2.13.8.61 365:569.56.237.29.6.8.4.73.214.302 372:62.38.12.2.4.102 412:570.571.45.13.12.4 460:7.70.72.1.46.72 474:23.234.6.132.16.99 543:102.572.220.65.10.4.204 588:1.107.4.107.0.49.152 605:573.275.574.21.7.39.79.28 626:21.76.5.218 647:263.355.575.576.577.42.5.39 817:65.51.6.18.123.79.55.245.213.578.579 995:252.14.25.5 1106:5.21.69.275.233.5.189.580 1188:39.32.159.145.131.36.145.5.18 2664:581.582.253.583.173.25.0.584 3816:276.19.1.20.276.277.276.278 3817:109.10.190.585 3818:19.1.26.88.273.586 3819:62.223.2.223.24.147.20 3872:19.0.30.111.218 45:85.106.9.0.88.587.81.85 88:74.6.34.0.3 122:588.155.35.14.128.7.220.155 123:14.48.17.57.32.14.85.316.589 190:590.66.65.137.364.56.3.9.219 291:1.17.321.26.223.86.28.94.297 326:353.153.17.15.37.91 336:195.591.58.3.51.22.7.55.72 342:18.7.2.15.24.18.59.592.593.594 357:245.24.89.2.89.29.3.195 358:13.2.3 388:10.11.13 472:595.596.51.10.6.51.10.51.238.51 533:124.31.10.4.8.40.171.292.597 587:38.20.15.62.18.4.18.143.62.267 673:90.36.42.120.12.4.48.112 674:42.17.127.32.75 877:188.0.188.72.17.28.72 915:598.599.295.16.17 916:27.255.600.154.93.3 917:107.16.18.107 967:24.0.3 1228:65.10.5.210.44.601.80.42 3820:253.310.33.6 3821:294.119.60.3.60.602.68.124 3823:54.45.4.126 3824:40.33.2 3825:264.109.13.116.109 3826:36.225.37.1 3828:19.15.36.48.80.19 3884:20.0.23.49 73:603.604.44.4.0.30 80:0.113.21.8.5 171:10.259.50.77.17.5 222:9.1.5.48 325:2.180.15 382:605.50.10.2.26.606 428:3.254.98.93.11.47.4.193 445:115.607.27.6.7.61 456:17.7.132.608.7.37 468:53.365.6.16.99.23.30.4.128.609.610 570:3.217.8 590:19.4.11.79 604:329.21.106.95.7 677:75.187.27.6.100 744:255.111.12.4.111.340.611.612.613.614 775:615.342.20.12.71.14.41.99.23 785:207.367.18.13.20.149.71.306.616.199 829:66.617.31.10 833:31.7.48 839:618.80.31.66.10.80.137 920:19.66.13.3.94.26.151.235.619 921:40.620.45.4.8.211.40.621 922:110.29.8.20.1.183.181 972:20.10.0.24.28.92.140 973:622.155.35.13.34.335.155 977:623.624.43.52.0.219.3.73.266 979:192.0.24.33.15.47.139.192.625 981:53.11.53.142.53.26.14.626 1250:82.5.14.76.21.317.158 2667:75.35.70.5.53 2734:0.106.203.32.133.258.358.627 3829:628.65.24.1.30.629.256 3830:630.212.24.13.30 3831:269.101.7.126.68.101 3833:266.59.13.23 3835:62.267.19.11 3836:114.20.114.56.15.134 3837:631.7.100 3865:19.1.25.146.19.180.632 3889:60.25.1.147.100.165 3891:11.127.142.149.52.68 39:35.21.0.5.93.4.20 50:350.90.14.5.76.157.0.135 111:633.2.14.2.18.180 118:74.98.12.6.14.23.5 168:59.28.11.5.71.28.339.362 275:634.73.248.3.1.213.73 395:635.13.34.7.108.19 410:636.102.22.13.4 454:637.19.4.7.104.132 511:38.8.17 524:10.4.178 542:85.67.22.10 699:5.48.28.27 714:638.43.27.3.20.78.114 737:43.12.17.18.195 800:318.270.65.37.34.18.1.34.33 906:639.61.31.10.328.40.169.84 909:43.27.640.29.4.9.43.641 925:368.205.34.4.2 926:49.2.10.29.49 927:26.4.37.30.15.30.96.30 1273:0.16.103.162.141.344.642.643.644 1279:9.39.5.63.645.646 1280:280.42.242.39.35.5.152.215.5.164 1284:647.67.5.104.23.21.35 2741:163.63.5.41.90.39 3840:648.649.24.1.91.30 3841:146.650.145.7 3845:68.33.11.29.124.651.249 3972:156.4.115.47.29.58.652 3974:82.64.53.6 3975:69.17.70.28 3976:69.65.12 12:119.19.4.1.0 132:42.275.14.39.106.653.185.369 154:34.1.6.149.16.5.57 266:81.7.215.1.23.177.271.336 270:20.92.1.22.28.331.654 333:95.655.58.217.15.4.55 361:72.2.7.72 381:656.657.54.16.2 485:12.658.16.8.3.29.46.133.217.277 521:150.10.22.659 591:51.660.182.256.51.22.23.3.51 639:82.35.42.16.103.57.146.88.661.120.662 742:368.258.34.12.5.58.111.58 760:144.663.664.146.370.29.3.15.12.115.144 811:274.38.18.142.4.71.193.169.38.274 840:665.666.667.222.16.31 866:1.22.72.79.72 931:178.7.3.36.48.20.41.220.88.668.366 934:669.670.1.16 993:86.25.59.13.16.55.26.70.86.671.672 1297:242.69.35.0.42.673 1317:21.203.0 2720:159.52.0 2745:32.15.32.64.25.151.120 3846:130.674.675.140.338.197.7.23.70 3847:250.216.34.1.34.165 3851:676.369.250.64.153.71.11.150.19.270 3852:677.313.38.58.4.193.122 3855:117.139.123.45.3.265.96 3877:68.24.0.24.298.119.74.101.194.181 3906:24.0.20.91.24.28.49 3911:349.43.33.5.33.273.43.110 3917:47.261.678.301.33.0.118 38:87.25.3.224.5.103.679.155 124:14.4.49.82.34.82.106.25.680 215:45.9.4.44.111.128.59.299.189 228:371.9.7.107.70.143.371.681 262:278.222.19.7.1.278 273:68.1.8.29.148.68.74 279:13.1.148 304:3.254.15.45.73.1 317:2.59.130.15.40 327:15.207.6.18.61 328:271.83.80.15.91.11 459:133.44.133.7.15.29.26 541:0.10.18.21 558:189.682.3.8.93.15 614:683.21.8.15 621:163.82.21.18.24.59.52.221 679:59.2.27.29.272.684 698:56.154.27.4 750:196.685.44.12.83.31 765:177.686.177.147.31.12.241 793:18.16.28.105.86 796:33.3.18.89.83.49.51.176.33 813:260.66.6.18.125.46.257.54 815:687.187.32.17.18.79.688.283.689.690 898:10.2.691.10 914:2.277.692.1.207 935:693.51.22.10.51.218 936:163.694.144.370.27.44 938:695.268.111.12.29 1007:9.5.14.93.70.261.696.697.698 1331:35.4.168.47.9.168.73.45.13.45.699 2673:700.198.35.23.49.5 3859:151.16.71.315.37.50 3880:701.702.80.182.89.5.182 20:32.154.81.5.42.120.32.0 48:117.8.43.119.45.1.0.28.66.119 59:42.69.0.17.28.108.26.703 126:85.21.14.0.32.39.97.221 242:68.31.12.8.2.3.74.704 277:2.103.29.57.6.1.107 402:77.6.48.13.23.57.131.200 421:234.705.155.108.17.11.17.132.23.706 434:19.10.11 440:33.11.3 464:15.86.367.7.28.143 482:6.200.70.183.13.30 487:268.44.8.6 516:2.130.92.20.17.28.30.272.157 573:707.56.309.8.47.248.45.4.44.185 669:42.23.14.13 689:708.709.354.45.4.27.26.58.47 703:8.154.710.351.73.168.224.73.12.27 733:711.237.12.8.165 734:38.4.12.58.93 781:14.23.17.18.712 849:0.25.3.25.29.143 939:713.19.22.36.17.36.57.714 1012:67.5.8.77.26.48.39.91.26 1013:20.86.0.15 1015:95.4.3.9 1342:67.198.63.9.59.63`.split(' ').map(l=>{const[a,b]=l.split(':');return[+a,b.split('.').map(i=>CLUBSQ[i])]}));
