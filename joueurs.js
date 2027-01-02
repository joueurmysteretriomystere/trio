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
Mapou Yanga-Mbiwa/yanga mbiwa/yanga/mapou:rom ol mon fra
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
Geremi/geremi/geremi njitap:rma che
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
Lucas Silva/lucas silva/lucas silva borges:om rma bre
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
Falcão/falcao/paulo roberto falcao:rom bre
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
Rafinha (1985)/rafinha/marcio rafael ferreira de souza:bay bre
Justin Kluivert/justin dean kluivert:rom nic ned
Gabriel Milito/gabriel alejandro milito/gaby milito:fcb arg
Roberto Di Matteo:che ita
Gregory van der Wiel:psg ned
Lucas Leiva/lucas leiva/lucas pezzini leiva:liv bre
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
João Mário (1993)/joao mario/joao mario eduardo:int por
Davy Klaassen:int ned
Malcom/malcom silva:fcb bor bre
José Bosingwa:che por
Fábio/fabio da silva:mun nan bre
Aldair:rom bre
Vincent Candela:rom fra
Günter Netzer/g netzer/g t netzer/g th netzer/guenter netzer/guenter t netzer/guenter th netzer:rma all
Baltazar/baltazar/baltazar maria de morais junior:atm ren bre
Toninho Cerezo/antonio carlos cerezo:rom bre
Fábio Júnior/fabio junior pereira:rom bre
Carlos Mozer/carlos mozer/jose carlos nepomuceno mozer:om bre
Fred/fred/frederico rodrigues santos:mun bre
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
José Enrique/jose enrique/jose enrique sanchez:liv esp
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
Raí/rai/rai souza vieira de oliveira:psg bre
Ricardo Álvarez/ricardo alvarez/ricky alvarez/ricardo gabriel alvarez:int arg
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
Bremer/gleison bremer/gleison bremer silva nascimento:juv bre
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
Sávio/savio/savio bortolini/sexoo al thiago/savio bortolini pimentel:rma bor bre
Jan Paul van Hecke:tot ned
Arnau Tenas/arnau tenas bazan/arnau tenas urena:psg esp
Norberto Alonso:om arg
Cristhian Mosquera:ars esp
Lucas Beraldo/beraldo/lucas lopes beraldo:psg bre
Leandro Castán:rom bre
Álvaro González/alvaro/alvaro gonzalez soberon:om esp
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
const CLUBSQ=`Marseille|Paris SG|AC Milan|Barcelone|Inter Milan|Chelsea|Real Madrid|Juventus|AS Roma|Monaco|Arsenal|Bayern Munich|Liverpool|Manchester City|Atlético de Madrid|Manchester United|Lyon|Tottenham|FC Séville|Ajax Amsterdam|Lille|Valence|Benfica|Dortmund|Bordeaux|Rennes|Lens|Villarreal|Naples|West Ham|Fiorentina|Lazio Rome|Galatasaray|Newcastle|Porto|Nice|Leverkusen|São Paulo|Aston Villa|Parme|PSV Eindhoven|Saint-Étienne|Fenerbahçe|Genoa|Sporting Portugal|River Plate|Flamengo|Everton|Nantes|Boca Juniors|Sampdoria|Fulham|Udinese|Sunderland|Atalanta Bergame|Espanyol Barcelone|Montpellier|Auxerre|Schalke 04|Crystal Palace|Betis Séville|Santos|Werder Brême|Hambourg|Beşiktaş|Grêmio|Real Sociedad|Olympiakos|Torino|Metz|Southampton|Celta Vigo|Lorient|Feyenoord|Saragosse|Strasbourg|Wolfsburg|Toulouse|Sochaux|Cruzeiro|Corinthians|Francfort|Newell's Old Boys|Watford|Wolverhampton|Glasgow Rangers|Bastia|Mönchengladbach|Middlesbrough|RB Leipzig|Leeds|Leicester|Blackburn|Celtic Glasgow|Portsmouth|Hellas Vérone|Dinamo Zagreb|Istanbul Başakşehir|Trabzonspor|Palerme|Stuttgart|QPR|Botafogo|Alavés|Atlético Mineiro|Fluminense|Bâle|Salzbourg|West Bromwich|Caen|Hertha Berlin|Internacional|Palmeiras|Nottingham Forest|Le Havre|Stoke City|Estudiantes|Getafe|Athletico Paranaense|Majorque|Anderlecht|Bologne|La Corogne|Cagliari|Brighton|Pescara|Los Angeles Galaxy|Guingamp|Brescia|Vasco de Gama|Cardiff|Athletic Bilbao|Malaga|Gérone|Las Palmas|Vitesse Arnhem|Al-Nassr|Cannes|Levante|Brest|Swansea|Bolton|Troyes|Birmingham|Panathinaïkos|Zénith St-Pétersbourg|Standard de Liège|Servette Genève|Racing Club (Argentine)|Charlton|Chievo Vérone|Bournemouth|Al-Hilal|Argentinos Juniors|Rayo Vallecano|Côme|Cologne|Independiente|Châteauroux|Reims|Vélez Sarsfield|Osasuna|Hoffenheim|Utrecht|Burnley|Sienne|Grenade|Al-Ittihad|Nancy|Salernitana|Tours|Monza|Sion|Antalyaspor|Albacete|Spartak Moscou|Shakhtar Donetsk|Braga|Mayence|Sassuolo|Empoli|Angers|Pérouse|Inter Miami|New York Red Bulls|Groningue|Nîmes|Le Mans|Al-Rayyan|Vissel Kobe|Eibar|Peñarol|Boavista|AEK Athènes|Dijon|Al-Shabab|Hajduk Split|Valladolid|Dynamo Moscou|Club Bruges|Brentford|Derby County|AZ Alkmaar|Ajaccio|Amiens|Al-Arabi|Nuremberg|Augsbourg|Arles-Avignon|Racing Paris|Coritiba|Twente|Santander|Partizan Belgrade|Los Angeles FC|Montréal|Adana Demirspor|Genk|Vicence|Al-Gharafa|Juventude|Colo-Colo|Sparta Prague|Kaiserslautern|Reading|Étoile rouge de Belgrade|Bari|Heerenveen|Al-Duhail|PAOK Salonique|Elche|Lokomotiv Moscou|Rubin Kazan|Venise|Baník Ostrava|Plaisance|Hanovre|Clermont|Fatih Karagümrük|San Lorenzo|Willem II|Djurgården|Red Star|Orlando City|Nacional (Uruguay)|Grenoble|Chicago Fire|Al-Ettifaq|Al-Jazira|Norwich|Rosario Central|Pumas UNAM|Anji Makhatchkala|Qatar SC|Cerezo Osaka|Gijón|Paris FC|Valenciennes|Coventry|Zurich|Rio Ave|Al-Ahli|RKC Waalwijk|Aris Salonique|Toronto|Grasshopper Zurich|Copenhague|Cremonese|Wigan|Istres|Martigues|Shanghai Shenhua|Banfield|Monterrey|Lecce|Reggina|Al-Ahli Dubaï|Vitória Bahia|Club América|Sivasspor|Al-Sadd|Cesena|Hebei Fortune|Livourne|Vitória Setúbal|Pisa|CSKA Sofia|Toulon|Swindon Town|Chennaiyin|Atlas|Estoril Praia|Kashima Antlers|Huracán|Brøndby|Laval|Kasımpaşa|Sheffield Wednesday|Steaua Bucarest|Sheffield United|Defensa y Justicia|Évian|Sparta Rotterdam|Tenerife|Nimègue|Umm Salal|Bursaspor|Almería|Cadix|Preston|Inter Zaprešić|Boulogne|New York City FC|Club León|Atlético Nacional|Millwall|Al-Ahli Doha|Hércules|Leganés|Konyaspor|Dynamo Kiev|Metalurh Donetsk|Fréjus|Delhi Dynamos|Perth Glory|Al Qadsiah|Hull City|Saint-Pierroise|Guangzhou Evergrande|Marítimo|Millonarios|Al-Nasr Dubaï|Alverca|Çaykur Rizespor|Union Berlin|Ipswich|Dunkerque|Liefering|Avaí|Padoue|Esbjerg fB|Sharjah|ATK|Messine|Blackpool|Huelva|Antwerp|Crotone|Munich 1860|Basconia|Charleroi|Talleres de Córdoba|Barnsley|Ancona|América Mineiro|Abha Club|Barranquilla FC|Junior Barranquilla|Düsseldorf|Créteil|Sturm Graz|Gueugnon|Zulte Waregem|HJK Helsinki|Columbus Crew|Ascoli Calcio|Universidad Católica|Čukarički|Go Ahead Eagles|Al-Shamal|Ankaragücü|Lausanne|SPAL|Avellino|Heracles Almelo|Politehnica Timișoara|Malmö|Alès|Phoenix Rising|Mumbai City|Danubio|Pune City|Bahia|Górnik Zabrze|Beveren|Wadi Degla|Goa|Instituto Córdoba|Neom|Yverdon-Sport|Kayserispor|Mogi Mirim|Apollon Limassol|Nagoya Grampus|Den Bosch|Fort Lauderdale Strikers|America Rio|CFR Cluj|Western Sydney Wanderers|Melbourne Victory|FC Tokyo|Persib Bandung|Paços de Ferreira|Shanghai Port|Nacional Madère|Tigres UANL|Figueirense|Monts d'Or Azergues|Kerala Blasters|De Graafschap|Apeldoorn|Tianjin Tianhai|Guimarães|Chivas Guadalajara|Urawa Red Diamonds|Kawasaki Frontale|Midtjylland|Slovan Liberec|Al-Wakrah|Aalesunds|Arta/Solar7|Louhans-Cuiseaux|Fribourg|Real Oviedo|Northampton Town|Rosenborg|San Jose Earthquakes|Panionios|Niort|Young Boys Berne|Fortuna Sittard|Dalian Aerbin|Karlsruhe|Fafe|Grêmio Osasco Audax|Dundee United|Beijing Guoan|Belgrano|Doncaster Rovers|Högaborgs|Helsingborgs|Diriyah Club|San Diego Sockers|Chieti|Reggiana|MyPa|Lahti|Kickers Offenbach|Al Ain|Bragantino|Chiasso|Rostov|Uerdingen|Brasiliense|Modena|Portuguesa|Žilina|Hertha Zehlendorf|Sport Recife|Deportivo Cali|Ferro Carril Oeste|Yokohama F. Marinos|Sedan|Triestina|Šibenik|Dnipro|Cartagena|Gazélec Ajaccio|FC Séoul|ASEC Mimosas|Logroñés|Ternana|Gençlerbirliği|Jiangsu Suning|Huddersfield Town|Slavia Prague|Larissa|Bristol City|PEC Zwolle|Waldhof Mannheim|Cercle Bruges|Dundee|Aldosivi|Sarmiento|FC Dallas|Anorthosis Famagusta|Pavia|Novi Pazar|Gloria Bistrița|ADO Den Haag|Lanús|Rayo Cantabria|Santiago Wanderers|Universidad de Chile|Querétaro|Los Angeles Aztecs|Washington Diplomats|HŠK Zrinjski Mostar|Delta Warsaw|Znicz Pruszków|Lech Poznań|Al Mokawloon Al Arab|Lumezzane|Envigado|Minnesota United|Bong Range United|Mighty Barrolle|Invincible Eleven|Africa Sports d'Abidjan|Tonnerre Yaoundé|Bryne|Molde|Leyton Orient|Dorados de Sinaloa|Platense|Baniyas|Marsala|Sagan Tosu|LASK|Kitchee|Qingdao Huanghai|Melbourne City|Excelsior (Réunion)|Pedrabranca|Differdange|Cobreloa|União São João|Chmel Blšany|Chemnitzer|Fortaleza|Pafos|Deportivo Saprissa|Stuttgarter Kickers|Orange County Blue Star|Benevento|Kouban Krasnodar|Club Olimpia|Paulista|Santa Cruz|Bunyodkor|Kabuscorp|São Caetano|Spartak Subotica|VV Noordwijk|Libourne-Saint-Seurin|Athens Kallithea|St. Lucia|INF Vichy|Lège-Cap-Ferret|Marsonia|Zagreb|Cerro|Centro Recreativo Porongos|Adelaide United|Al-Orobah|Palm City|Lanceros Boyacá|Dinamo Tbilisi|Rustavi|Dinamo Batumi|Sabail|Pogoń Szczecin|Pyunik|Estrela da Amadora|Aktobe|Torpedo Kutaisi|Manisaspor|Penafiel|Herzogenaurach|Leça|Roeselare|Talleres de Remedios de Escalada|Salgueiros|Haarlem|Treviso|Novara|Kifisia|Portland Timbers|Željezničar Sarajevo|Teplice|Ústí nad Labem|Sint-Truidense|Sepahan|Oriente Petrolero|Criciúma|Villa Nova Atlético Clube|Sona|Tre Penne|Mladá Boleslav|AlbinoLeffe|CSKA Moscou|Kjøbenhavns Boldklub|APOEL|Rollon|Excelsior|Oxford United|Rotherham United|Kolubara|Košice|Rozwój Katowice|Strømsgodset|Krasnodar|Júbilo Iwata|Shrewsbury Town|Tranmere Rovers|Dalian Professional|Farul Constanța|Sportul Studențesc București|Tampa Bay Rowdies|Grosseto|Royal Excelsior Virton|Krasava ENY Ypsonas|Osijek|Ponferradina|Gladsaxe-Hero Boldklub|Hvidovre|Estudiantes de Buenos Aires|Maidstone United|Al-Fayha Club|AIK Solna|Mulhouse|Accra Hearts of Oak|El Jaish|Ittihad Club|Vejle Boldklub|Al Bidda|Queen's Park|Ribeirão|Ituano|Winterthur|Southport|Tiefenbach|Rentistas|Boston River|La Gantoise|Sutjeska Nikšić|Dynamo Dresden|Reșița|Craiova|Trente|Ravenne|Preußen Münster|Haltern|Centro Atlético Fénix|Famalicão|Karacabey Birlikspor|İstanbulspor|Peterborough United|Arsenal Kiev|Desna Chernihiv|Peralada|Ponte Preta|Real Bamako|Energetik-BGU Minsk|Hyde United|Forest Green Rovers|Rochdale|Hearts|Volendam|Ericeirense|Independiente del Valle|Paraná Clube|Elversberg|Győri ETO|Londrina|Motherwell|Frosinone|Westerlo|Muri|Sport Club Corinthians Alagoano|CRB|Omonia|AEL Limassol|Råå|Aves|Renato Curi|Barnet|Yokohama Flügels|Reipas|Hansa Rostock|Sydney|Maccabi Marseille|Besançon|Al Kharaitiyat|Eyüpspor|Joué-lès-Tours|Dulwich Hamlet|Hässleholm|Vilnius|ŁKS Łódź|Sanremese|Levski Sofia|Erzurumspor|Charlotte Independence|Elazığspor|Kilmarnock|Inter Turku|Borneo|Radnički Pirot|Loznica|Smederevo|South China AA|BATE Borisov|XV de Jaú|Ceará Sporting Club|DAV Santa Ana|Independiente Medellín|OFK Belgrade|Asociación Coronel Brandsen|Estrella Berisso|Vaduz|Poitiers|Orléans|Avranches|Quevilly-Rouen|Arminia Bielefeld|Al Raed|Ferencváros|Liaoning|Chainat Hornbill|Santa Clara|CU Micaelense|Salamanca|São Roque|Häcken|Limonest Saint-Didier|Niki Volos|Cordoue|Xinjiang Tianshan Leopard|Extremadura|Deportivo Wanka|Alianza Lima|Osnabrück|Johor Darul Ta'zim|ViOn Zlaté Moravce|Eskilstuna|Rovaniemen Palloseura|Palm Beach Stars|Sant'Angelo|Salon Palloilijat|Wattenscheid|Darmstadt|Sambonifacese|Notts County|Luton Town|Kaisar|Bhayangkara Presisi Indonesia|Lokeren|K. Patro Eisden Maasmechelen|Vålerenga|Al-Shahania|Santo André|Trelleborgs|Cortuluá|Club Plaza Colonia de Deportes|Charlotte|Palmaflor|Carl Zeiss Jena|Oita Trinita|Badalona|Stella Club d'Adjamé|Ufa|Heartland|Ross County|Honvéd Budapest|Žalgiris|Macarthur|Sanfrecce Hiroshima|Sintrense|Fátima|Molenbeek|Emirates Club|Lokomotiva|Concordia Knurów|GKS Tychy|Greuther Fürth|Sabah|Pula Staro Češko|PaPe|Kuusankosken Kumu|Houston Dynamo|Zavrč|Koper|Sabadell|Emmen|Huracán de Tres Arroyos|Roda JC Kerkrade|Ulsan HD|Borgosesia|Marbella|Bohemians|Akhisarspor|North East United|Semen Padang|Eintracht Braunschweig|St George|Alemannia Aachen|Hrvatski Dragovoljac|Pizzighettone|Gaziantep|Amed|Sakaryaspor|New England Revolution|Fath Union Sport|Holstein Kiel|Charlottenburg Berlin|Persepolis|Miami Dade|Aldershot|Colchester United|Belasica|Spezia|Virtus Lanciano|Cape Town Spurs|Bidvest Wits|Sirens|Dordrecht|Joinville|Urartu|Qingdao Red Lions|Pasching|HSV Barmbek-Uhlenhorst|Saarbrücken|Reus Deportiu|Panthrakikos|Pobla de Mafumet|Gimnàstic de Tarragona|Lecco|Teramo|Velež Mostar|Neretva|Motor Lublin|NorthEast United|Telstar|Campomaiorense|ÍBV|Admira Wacker Mödling|Rapid Vienne|Cambuur|Nuorese|Torres|Minervén Bolívar|Atlanta United|Borovo|Vojvodina|Rocca Priora|Lupa Castelli Romani|Académica de Coimbra|Altınordu|Çorum|Poissy|C'Chartres|Schaffhausen|Aarau|Beira-Mar|OFI Crete|Écija Balompié|Ibiza|Oriental de Lisboa|Machico|Jiangsu|Eupen|Varese|Lugo|Arsenal de Sarandí|Aubervilliers|Batatais|BSK Borča|Deportivo Morón|Cobresal|Trasandino de Los Andes|St. Gallen|Holbæk B&I|Zawisza Bydgoszcz|Widzew Łódź|St. Pauli|Al Fateh|Dalian Yifang|Saint-Denis Saint-Leu|Freamunde|Beijing Renhe|Casa Sports|Mirandés|Forlì|Bellaria Igea Marina|Sarajevo|Esteghlal|Oldenburg|ASC Daco-Getica București|Baulmes|Qingdao|Shenzhen|Lorca|Trapani|San Fernando|Antequera|Hereford United|Northern Fury|Muangthong United|Salford City|Étoile Carouge|Mantova|Botev Vratsa|Hibernian|Aberdeen|Real Salt Lake|Guarani|Macclesfield Town|Sigma Olomouc|Oostende|Gyeongju Korea Hydro & Nuclear Power|Jeonbuk Hyundai Motors|Vaal Professionals|Foggia|Shimizu S-Pulse|Rijeka|Vorwärts Steyr|Grazer AK|Racing FC Bafoussam|Cerro Porteño|Valletta|United|Kavala|Atromitos|Gaziantepspor|Adanaspor|Versailles 78|Bourgoin-Jallieu|Pouzauges Bocage|Kashiwa Reysol|Austin Bold|Atlético Levante|Pau|Covilhã|B-SAD|Toluca|Andorra|La Equidad|Cincinnati|Club Recreativo Granada|Tombolo|Defensor Sporting|Miami Beach|Châtellerault|Racing Club Heemstede|New York Cosmos|South Florida Sun|Kansas City Comets|Baar|Zug|Rio Branco Atlético Clube|Murata|Goiás|Kyoto Sanga|Al-Wahda|Sliema Wanderers|Grêmio Esportivo Brasil|Rapid București|Milton Keynes Dons|Chester City|Wrexham|Sydney Olympic|Renate|Metalist Kharkiv|Internațional Curtea de Argeș|Pandurii Târgu Jiu|Morón|Isola Liri|Casertana|Cheltenham Town|Real Unión|Étoile Sportive du Sahel|Rodez AF|Louviéroise|Dalian Shide|Shandong Luneng Taishan|Amorebieta|Desportiva Capixaba|Plymouth Argyle|Austria Vienne|Austria Kärnten|Atletico Roma|Dinamo București|Manchego|Gimnasia La Plata|Leones Negros|ASOA Valence|Astra Giurgiu|Ermis Aradippou|Grimsby Town|Örebro|Atlante|Linz|Atlético Celaya`.split('|'),CARR=new Map(`7:3.1.183 230:44.15.6.7.15.136 232:137.24.7.6 8:61.3.1.152.61 684:153.49.3.28.18.82.49 9:9.1.6 1:15.309.6.126.2.1 95:16.6.167.152 0:376.19.7.4.3.2.1.15.126.2 181:9.7.10.3.184.10 231:79.40.3.4.6.2.80 2:65.1.3.2.46.104.494.105 11:39.7.1.7.39 209:15.7.15.7.9 257:66.14.3.14.243 3768:19.3.495.496.138.19.73 3769:168.41.7 346:96.497.310.17.6.2 150:311.377.139.69.32.0.11.30.169 256:244.185.19.12.3.14.244.65.183 442:245.269.170.56.170.10.5.2.214.20 76:25.23.3.1 97:35.16.17.214 370:58.62.6.10.42.97 274:498.499.500.23.11.3.246 477:501.106.5.30.8.12.98 400:29.140.5.13.312 351:26.6.15 141:57.270.0.24.56.186.90.15 149:187.127.0.5.271.32.5.215.378 354:20.5.6 163:502.4.13.2.12.2.35.0.128.171.216.172.216.43.247 192:503.272.34.9.6.11.47.188.67.37.154.313.504.314 251:37.2.6.2.243.37 31:505.506.507.508.509.9.1.2.5.13.0.248 140:48.0.24.7.5.21 383:73.10.15.42.73 409:510.511.107.23.13 507:17.512.315.249.91.11 10:18.6.1.18.273 184:9.39.7.3 883:3.128.8.128.316.513 3:1.10.6.1.12.13.42.141.5.271.7.108.379 19:380.99.28.1.15.21.49 182:514.9.7.317.515.45.82.381 202:10.3.5.9.155 347:70.17.6.17.214 405:217.5.62.76.13.28 6:250.22.6.15.1.7.22.250 61:382.18.3.7.1.37.3.251 93:9.20.16.3.9.67 161:516.171.35.9.15.7.0.29 246:185.40.5.6.11.185 496:69.107.70.12.11.136 3776:311.109.91.5.167.42 94:16.3.274.20 323:14.12.5.2.14.517 237:6.318.119.3.4.252.5.47.50.173.319.253 280:15.74.3 451:156.11.156.10.4.32.189.173.383 151:0.10.13.18.173.29.120 286:157.14.13.3 243:137.2.10.7.4.13 426:120.5.108.47.15.4.5.4.8.28.42 252:66.190.12.6.11 284:15.38.3 318:217.5.14.6 470:320.2.5.2.320 115:110.63.13.11.16.169.518 145:77.0.9.15.0.48 340:157.15.27.14.4.111.254.191.379.519 553:218.30.7.2.121.4.128 173:20.100.11.4.0 248:19.6.4.32.35.219 349:11.36.6 554:128.4.275.128.2.7.312 3800:25.6 15:1.77.7.0.2 16:142.41.1.7.183 223:384.321.67.9.3.13.67.520 255:255.74.21.3.14.312.521.189 603:522.48.41.20.0.29.0.129 3771:19.2 14:48.0.71.6.5.1 56:1.7.11.136 162:322.20.21.2.18.0.42.192.142 241:28.39.4.7.6.7.276 4:523.220.105.2.1.5.105.34.105 102:158.127.16.5.98.69.323.385.524 139:48.0.2.5.219.253 148:159.69.0.10.27.38.386 166:525.52.221.45.3.10.15.4.0.4.52.18.215 195:16.9.15.18.193.273 239:526.104.112.4.6.42.80.252.323 443:527.222.25.5.10 471:528.223.36.11.5.36 3772:46.6 69:6.23.4.1 75:14.11.1 147:109.0.5.10.17.324 203:24.9.6 362:143.23.6 797:24.18.3 885:14.15.30 5:277.22.5.1.5.10.46.529.530 62:531.174.138.6.1.113.82.251 82:20.1.8.3.47.38.1 169:194.20.9.41.23.10.3.5.0.325.0.122 189:532.100.4.9.17.11.50.17.533 2658:114.0.59.0.25 233:44.3.6.4 244:12.6.33.15.115 350:37.6.34.15.183 393:57.10.13.534.215 450:130.10.113.130.7.85.35.130.251 763:387.99.7.8 784:106.58.18.3.18.195.196 827:63.36.17.214 3774:105.6.67.105 30:1.85.66.47.10 54:16.0.33.326.35.1.25.197.24.20 92:56.28.186.41.57.3.0.4.15 96:16.10.16.388 117:106.11.4.115.12.16.246.106 153:57.12.0.53.144.31.101.219.535.86.327.389 188:69.9.10.13.6.17.59.97.390.536 238:537.538.391.80.112.122.3.2.79.67.193.539.37.540.541.391 531:24.131.11.0.11 884:39.8.2 3794:224.59.11 3822:127.170.72.10.24 3827:77.33.17.83.48.83.144 183:9.10.3.5 278:21.13.3.1 469:45.39.31.4.5.2.4.43.39 583:225.542.175.15.4 886:19.7.51.15.543 52:78.9.8.1.2.24.173.278.256.275.226 110:40.15.16.3.14.80 133:25.2.24.16.25.194 135:544.0.198.16.42.67.392.545.546 143:547.257.199.0.2.11.24.127.327.548 165:41.10.41.35.0 307:91.47.3.17.393 378:61.6.13.61.2.61.328.104.279.97 520:23.11.23.40.81 887:53.258.12.247.19.200.5 3775:21.190.71.13.66 33:245.75.9.1.4.223.141.92.184 112:114.16.6 247:394.227.40.15.6.63.132 268:4.129.55.12.3.11.38.228.129.61 272:221.36.7.11.3.4.46.118.221 322:549.550.96.76.11.14.7.228.2 329:27.14.13.3 353:45.6.28.7.2.5.183 369:100.6.7.110 387:49.80.29.15.13.7.49.271.49 396:12.13.5.10.73 430:11.15.246 589:551.244.27.14.4.123.104.160.552 596:20.33.10.24.41.257 3773:129.40.3.46.21.46.129.105.280.129.395.553.129.396 3777:329.34.6.64.34 3850:41.5.41.115.47.29.554.397.555 109:96.310.16.70.12.145.16.229 113:16.11.16 191:556.45.34.14.9.15.5.32.154.330 199:109.9.14.133.230 204:254.107.12.70.9 314:3.27.12.28.11.28.2.38.31.27.155 425:21.5.15.32.189.398.399 519:11.23.11.23.8 582:400.281.4.32.0.400 595:20.33.1.59.331.41 608:1.20.2 682:557.558.231.232.559.28.1 3786:58.76.1.22.316 71:2.1.13 81:1.26.86.27.6.51.29 101:86.16.5.6.2.144.401.560 156:161.0.5.14.18 159:114.0.9.13.72.259.561 210:3.124.9 287:3.15.146.88 385:562.321.176.23.15.10.8.4 719:111.8.12 871:25.24.10.16.25.0.69.48 940:57.10.0 3778:185.93.70.12 3779:44.15.44.42.21.31.44.243.233.399.216.563.564 3863:48.50.6.88.67.147.86 18:50.4.1.32 51:1.12.59.56.565 53:114.5.10.94.6.252.231.0.248.1 55:1.89.5.2.89 77:48.311.81.1.7.17.7 254:32.566.14.3.97.32 258:45.80.29.12.3.282.116 319:567.177.71.174.197.14.154.5.14.104.84.102.65 441:10.59.5.8.126.201 453:19.4.10 522:87.11.4.11.184.568 574:20.12.20.76.2.113 888:402.34.84.12 889:283.7.30.214 908:78.89.12.6 152:0.10.2.10.59.117 193:34.569.284.332.5.6.9.403 285:10.200.8.7.3 368:260.22.404.74.260.6.9.44.260 508:78.570.199.23.76.4.11.17.196.40 655:245.86.0.33.0.405.52.26 896:148.202.50.9.15.233.49.153 2655:82.55.1.24.55 2656:25.1 3780:571.272.4 3781:406.162.12.261.280 87:72.10.110.0.31.42 127:16.26.35.0.101.33.5.59.134.117.20.333.216 197:22.9.13.6 253:6.122.12.6.29 259:80.332.572.34.3.5.105 321:6.7.6.5.14.7.2.32.155.318 488:573.73.40.2.50.5 537:41.9.11 556:4.574.285.226.7.2.7.334.42 723:57.8.2 3782:575.52.50.44.15 13:3.14.43.4.1 44:16.9.3.8.1.9.72.407 194:286.36.17.15.51.9.229.408 224:287.9.203.16.18.10.86 250:40.409.410.227.19.6.2.58.19.58 297:19.2.3.33.21.40.20 420:29.288.143.17.15 429:83.38.15.4.38.47.335 436:19.17.4.200.15.76 547:178.36.5.76.23.51.175 548:146.22.145.411.23.14.133.35 828:36.6.117 2665:75.70.15.47.35.398.576 3798:412.44.25.90.3 234:255.6.3 324:103.6.66.2.152 367:413.15.6.36.29.18.126.413 386:25.4.15.10.62.577.289 392:137.10.13.97.147 406:578.579.580.76.13.8.4.42.30.58 431:254.23.15.23.64.74.229.581.254 607:44.20.2.32 752:204.92.115.18.8.32.25.188.319.582.115.336 951:57.0.85.9.414 3784:87.3.133.19 3805:125.1.205.228 74:119.6.119.55.1.38.42 78:16.1.12 186:290.9.3.184.313.95.290 355:11.162.6.52 446:36.5.10 678:21.117.6.28.27.285 808:160.285.18.14.4.31.14.148 3848:337.107.89.11 3915:146.34.13.21.47.21.41.291.583 34:46.37.21.37.292.1.2.37.2 107:41.142.16.140.0.32.152.32.415 131:16.13 187:79.9.4.13.8.338.584.585.586.587 200:25.9.5.2.9.28.2.72.229 201:43.339.2.9.8.271.8.43 240:19.50.6.4.2.102 249:19.63.6.17.63.60.416.340 281:206.23.13.3.13.32 423:69.33.51.15.47.17.53.31 504:234.12.38.16.94.32.234.173.234.588.417.234 555:235.589.95.39.54.7.2 3770:45.293.330.6.55 3787:236.62.10 3857:78.127.87.4 99:69.16.8.7.3.64.341.590 146:24.2.3.0.24.143 211:44.17.11.9 235:591.294.31.7.3.6.189.19 330:45.13.45.14 356:100.8.5.6 697:314.35.10.28.136.314 801:21.132.6.18.60 3783:19.74.2.19 3788:148.4 3789:163.73.12.42.73 3790:50.21.10.58.138 70:73.40.33.12.1.8.247.167 72:22.11.140.20.1.8.22.144 84:45.3.9.18.6.22.132.67.95.45 90:75.72.1.18.14.21.75 121:48.38.41.30.8.0.16.205 138:295.75.5.0.280.418 185:419.9.12.8.51.592.323.419.289.593 292:3.11.12 303:44.3.34.4.5.64.276.34.64.296.412 404:13.5 419:84.258.4.90.17.12.17.93.29.126.38.342 598:73.594.5.20.110.102.420 638:421.114.86.26.16.24.0.29.25.149.168 721:82.45.49.30.8.4.205 722:37.74.220.112.8.2 786:18.13.18 894:10.595.297.596.84.117.224.38.5 1031:77.3.58.35.29.26 1032:75.9.2.18 3785:185.19.40.3.73 3935:10.72.422.149.21.27.48 58:9.1.51.192.401 104:41.16.14.1 120:597.598.5.135.22.5.15.8.25.16.179 164:599.383.36.207.19.28.0.7 179:26.18.9.4.21.14.0 213:256.159.9.5.38.29.59 267:19.262.10.3.8.189 296:168.18.3.17.38.14.22 360:600.6.227.135.66.10 363:12.6 384:15.309.53.10.83.124.5 444:80.176.252.5.10.80.51.67.51.65 597:384.187.20.10.8.282.39.98.263 615:56.208.33.0.41.601.56.20.67.48 630:48.1.20.86 635:114.57.85.33.7.16.144 720:80.8.1 738:416.99.76.8.20.42.18.54.2 892:343.7.4.602 895:603.13.604.344.143.68.29.164.93 910:120.9.91.38.15 911:19.8.51.9.70.47.19 3791:46.4.101.264.22.46 3792:27.345.27.132.10.27.280.423 3947:41.91.5 63:74.131.15.1.131.49.74 66:49.150.8.180.145.1.7.8.49 86:63.206.178.58.115.1.11.184 196:9.14.605.14.195 198:6.9.12.167.98 236:606.607.298.6.128.3.32 335:19.14.70.17.228.346 348:96.4.6.5.13 397:90.288.33.38.13.12.124 407:299.424.17.299.101.38.13.2.164 408:58.13.11.32 455:58.2.23.10.100.10 463:265.20.31.7.10.207 465:10.143.53.7.76.113.425.266 466:29.5.12.20.29.38.258.608 481:100.89.5.89.17.426 545:7.165.609.125.43.68.23.18.68.31.64.121.256 549:610.199.1.23.98.20.53 568:2.7.16.180 680:60.230.28.1 897:6.18.27.21.27.21.233.427.611 2684:0.59.127.77.24.32 3793:118.176.13.118 32:287.209.139.1.33.17.38.47 43:114.16.24.2.1 68:8.347.21.1.2 114:15.16.97.102 130:16.5 283:22.14.5.3.5.2.136 288:221.66.3.13.60 341:82.55.14.12.82.191.82 375:612.96.18.6.10.29.348 448:349.131.613.197.5.6.151.10 462:222.23.10.222 495:11.36.12.7.23 535:350.146.0.13.63.11 539:170.237.52.8.11.7.228.238 753:351.293.99.1.8.230.253 766:16.8.167 851:106.87.10.36.53 861:55.6.36 1084:428.72.1.16.35.204 3795:160.34.21.104.13.22.45 3796:37.111.5.403.37 3797:40.12 3799:61.6 3801:148.43.74.43.4.148 3893:77.127.8.141.52.165.343 98:204.16.17.16.28.32.35 128:51.93.16.14.247 175:58.10.58.0.54 208:147.429.87.7.5.9 269:3.8.2.19.115.178.103.215.189 282:22.21.4.7.13.11.3.152.3 389:614.615.294.15.44.38.13 391:10.13.12.93 394:112.13.10.3 432:23.15.23.5.38 509:349.131.7.18.140.17.28.52.190 676:616.239.28.1.282 758:617.51.15.8.618 899:111.2.80.37.5.27.411.37.243.37 901:352.47.13.4 902:619.23.240.66.33.12 903:45.300.22.5.13 929:99.267.353.1.18.161.68.43.30.238.99 943:16.75.1.24.620 3802:49.3.27.49.153 3803:240.19.3 3804:354.105.83.47.17 3839:223.81.1.81.256 3842:34.17.34.41.144.44.74.21.31.122.342.260.342 60:37.1.17.37 67:117.18.1.44.84.205 157:13.33.101.0.164.85.164 158:146.0.5.23.21.59.64.42.32.81.355 212:9.5.28 225:9.0.92.208.301.208 260:430.40.3.11.2.40 263:73.262.85.10.3.73 289:3.5.8.31 376:43.2.6.4.5.9.8.39 498:356.357.34.12.11 499:30.7.12 563:52.94.4.53.2.167.125.122.174.621 636:0.72.26.18.3.431.21.8.622 652:114.0.168.109.113.26.25 844:1.347.36.38.623.36 3806:58.7.231 3808:44.84.8.54 3856:34.84.1 293:190.117.124.5.6 478:23.5.2 571:432.63.36.2.4 751:16.8.18.166.237 1142:9.35.7 3810:22.433.30.2.22 3923:78.77.21.3.44 433:19.7.11.15 452:10.108.62.11.162 3812:153.124.153.49.12 116:46.2.16.29.46 172:15.117.0.42 276:5.87.3 427:5.135.201.15 458:70.10.12.64.93 461:161.23.33.66.10 952:434.118.16.33.10 1096:9.0.16.0 1165:77.93.59.91.26 3815:161.132.10.66 85:159.624.1.81.12 207:10.88.159.9 626:20.57.0.264 995:287.16.24.0 3817:131.11.253.625 3872:19.1.42.123.264 88:61.5.40.1.2 358:13.6.2 388:11.15.13 674:26.17.101.41.69 915:626.435.326.12.17 917:71.12.18.71 967:22.1.2 3820:291.284.34.5 3823:73.31.4.144 3824:37.34.6 3825:349.131.13.136.131 3826:47.309.33.3 3884:21.1.29.66 80:1.93.20.7.0 222:9.3.0.51 325:6.103.14 570:2.179.7 590:19.4.15.98 604:338.20.142.96.10 677:69.217.28.5.152 829:63.358.36.11 833:36.10.51 2667:69.25.83.0.59 3830:627.260.22.13.42 3833:239.55.13.29 3835:82.300.19.15 3837:628.10.152 410:629.106.23.13.4 511:49.7.17 524:11.4.147 542:109.72.23.11 699:0.51.27.28 737:45.8.17.18.193 925:302.227.40.4.6 3841:92.630.200.10 3974:78.76.59.5 3975:77.17.83.27 3976:77.87.8 12:79.19.4.3.1 361:60.6.10.60 521:162.11.23.631 934:632.633.3.12 1317:20.257.1 279:13.3.133 317:6.55.161.14.37 327:14.154.5.18.46 541:1.11.18.20 614:634.20.7.14 698:52.180.28.4 793:18.12.27.155.119 434:19.11.15 440:34.15.2 487:267.50.7.5 669:26.29.16.13 733:635.274.8.7.248 781:16.29.17.18.436 1013:21.119.1.14 3866:118.61.34.7.46 4011:181.84.13 65:58.1.29.9.19 295:19.3.2.40 528:636.100.4.23 724:637.638.19.8.4 946:639.640.30.4 947:437.43.54.17.14 1029:114.0.18.27 3813:181.159.6.159 4149:25.194.32.11.32 214:44.14.9.67 380:641.23.6.58.642 439:643.644.44.1.15 610:20.91.18 617:17.58.33.181.20 764:645.646.20.8.7 932:647.143.101.10.13 958:140.59.13 2791:237.48.1.25 3870:157.74.3.157 3873:65.12.31.65 3875:37.19.15.60 4170:72.25.8.53 79:1.40.89.17 794:18.51.1.119 869:112.6.16 960:63.11.7.76 966:176.648.649.5 3878:239.14.405.45 3879:135.303.122.11.73 513:25.11.17 773:40.23.38.8 1075:16.35.25.0 1085:69.0.11.69 3899:111.176.15.42.104 4056:57.12.203.359.237 24:26.3.1.0.138 850:5.36.113 986:650.133.197.44.17 988:22.36.14 3901:177.31.84.5 3940:651.37.1.37 479:5.124.326.201.2 648:351.26.0.36 846:93.36.12 879:652.20.124.17.19 997:153.100.30.7.14 373:12.6.13 480:5.59.51.2 510:54.39.7.39.17 577:80.10.71.3.13 651:653.26.13 1010:128.2.33.17 1126:299.654.0.47.13 1421:0.194.209.9 2700:48.58.0.97 3922:116.17.27 3924:124.655.656.5.155 449:40.5.10 476:135.12.151.17 497:19.11.12 1022:11.39.120.121.15 653:1.26.25.113.81 772:67.340.240.12.8 2713:75.0.33.38.438 2840:139.209.56.1.657 2975:35.69.1.85.35 3937:19.15.47.81.133 942:107.337.23.3 178:15.20.192.0.84 633:1.36.54.20.304 654:168.26.8.89 2818:48.0.25 971:15.5.38 704:266.360.54.15.28 3956:658.76.17 3955:104.68.7 3958:659.291.44.84.13 989:8.43.106.121.10 848:660.351.36.10 1285:49.23.0.8 167:22.10.0.113.31 3900:34.19.34.7 364:7.8.151.6 632:217.106.20.7 177:102.0.102.4 771:217.36.38.8.67 3970:40.17.19.167 1418:661.105.65.9.19 4060:34.10.34.63 3932:14.74.103 1189:20.124.15 3957:62.662.100.33.7 1065:663.202.151.12 649:56.26.0.81.35 4260:210.664.73.0 1104:69.17.69.7 4115:95.52.17.52 1734:35.0.41.1.48 1719:421.26.23.9 658:25.106.26.4 1066:10.0.23 4193:302.346.360.75.5 1410:262.665.360.9 3978:79.118.3.60.112 3959:45.6.30 1847:336.26.9.1.85 3057:209.137.75.0.85 1469:82.0.9.82 768:7.666.8 492:151.12.17.70 1064:11.206.8.283.19 1050:3.21.34.13.33 875:220.20.350.146.87.11.76.35 880:410.211.17.108.9.120.97.667.146 930:196.230.9.2.175.54 1109:16.8.127.25.119.212 2697:114.361.1.431.24.429.172.668 3807:40.3.58.67.115.40 3809:116.175.44.15.116.49.148.116 25:82.197.44.1.15.6.0.8.82 160:669.670.162.11.76.0.42.136.37.118 205:213.30.13.4.18.9.110.67.671.672 301:439.440.73.93.3.440.15.673.439 379:226.8.6.50.2.4.39.50 398:13.5.141.12.108.98.324 467:192.674.34.12.5.42 514:96.310.13.17.36.231 594:20.38.47.1.47.441 662:26.362.87.23.40.120.26 854:295.56.89.1.36.53 864:36.426.126.11.47.126.313.442 872:675.443.182.99.4.16.7 890:155.218.182.7.2.95 904:19.185.15.19.11.133 300:19.2.7.3.4.17.19.59.676 344:44.34.14.22.0.444.2.29.14.677 366:23.73.6.12.23.62.173 415:45.11.132.13.55.132 503:678.363.445.19.3.12.19.446.679.376.446.363 540:65.176.11.7.11.65.126.105.680.150 618:22.21.3.47.20.364 729:447.348.62.8.0.36 735:46.4.30.39.4.37.46.8.80.118 739:49.6.8.21.160.49.160 746:56.33.8.16.269.681 1079:20.682.139.26.1.29.1.25 1147:377.57.9.39.4.43.0.188.305.683 1148:56.17.1.58.216.159.69 1153:209.269.0.28.50.39.55 3811:19.12.162.19.296.448.122.64.51.32.19.684 17:7.95.47.1.7.30.155 46:685.170.361.1.33.13.94.47.151 320:406.122.14.5.14.46 371:157.45.6.4.91.67 491:686.687.101.94.38.249.70.12.94.17.115.164 517:434.688.689.449.80.17.328.3.328.261.80 612:1.56.20.30.155.256 690:68.30.443.365.50.52.28.7.68.50 706:125.7.52.18.32.28.8.9 948:52.7.101.0.123.42.46.366.157.221 953:116.66.56.27.19.0 2710:25.232.4.53.41.67.108.109.690 3869:19.8.89.35.21.151 4016:24.72.15.33.252.268.691.692.693 4019:137.24.29.6.694.24.695.696.697.322 21:1.0.53.32.31.48 49:698.699.700.213.40.5.14.42.1.145.701.702 105:703.37.16.3.27.112.74.704 106:177.22.5.16.7.14 180:174.74.6.9.12.21.0.705 264:155.226.7.3.2.450 352:354.61.34.6.13.7.46 365:706.52.274.30.5.7.4.54.285.330 372:82.49.8.6.4.106 412:367.707.31.13.8.4 424:116.49.50.39.31.15.5.4.116.708.116.709 460:10.83.60.3.44.60 474:29.315.5.94.12.115 543:106.710.265.87.11.4.199 588:3.71.4.71.1.66.205 605:711.181.712.20.10.35.98.27 647:209.301.713.714.715.26.0.35 817:87.62.5.18.120.98.67.225.261.716.717 1106:0.20.77.181.186.0.171.718 1188:35.41.139.200.124.47.200.0.18 1204:12.114.92.345.14.44.74.41.451.246.435.719.327 2664:720.721.291.722.122.24.1.723 3816:304.19.3.21.304.134.304.368 3818:19.3.32.85.188.369 3819:82.212.6.212.22.145.21 45:109.142.9.1.85.370.86.109 122:724.241.25.16.175.10.265.241 123:16.51.17.53.41.16.109.407.725 190:452.63.87.107.365.52.2.9.150 291:3.17.335.32.212.119.27.126.278 326:352.164.17.14.33.84 336:193.726.43.2.62.23.10.67.60 342:18.10.6.14.22.18.55.727.728.729 357:225.22.81.6.81.30.2.193 472:730.731.62.11.5.62.11.62.156.62 533:111.36.11.4.7.37.112.386.453 587:49.21.14.82.18.4.18.195.82.300 673:75.47.26.90.8.4.51.146 877:250.1.250.60.17.27.60 916:28.235.454.180.68.2 1228:87.11.0.233.50.732.110.26 2674:24.0 3821:277.79.80.2.80.455.65.111 3828:19.14.47.51.110.19 57:6.1.134.115.60.44.134.370.50.210.733.134 73:456.734.50.4.1.42 155:0.2.101.320.306.363.371.735.736.737.738.739 171:11.207.58.70.17.0 382:740.58.11.6.32.741 428:2.339.99.68.15.39.4.121 445:95.742.28.5.10.46 456:17.10.94.743.10.33 468:59.268.5.12.115.29.42.4.175.744.745 701:15.28 744:235.123.8.4.123.346.372.746.747.748 775:749.425.21.8.64.16.38.115.29 785:154.307.18.13.21.88.64.331.308.197 839:457.110.36.63.11.110.107 920:19.63.13.2.126.32.178.316.750 921:37.751.31.4.7.282.37.458 922:118.30.7.21.3.151.102 972:21.11.1.22.27.117.190 973:752.241.25.13.40.296.241 977:753.459.45.48.1.150.2.54.239 979:191.1.22.34.14.39.157.191.754 981:59.15.59.130.59.32.16.755 1250:78.0.16.57.20.203.168 2734:1.142.257.41.125.163.213.756 3829:757.87.22.3.42.303.236 3831:354.104.10.144.65.104 3836:148.21.148.52.14.183 3865:19.3.24.92.19.103.758 3889:80.24.3.145.152.248 3891:15.101.130.88.48.65 39:25.20.1.0.68.4.21 50:428.75.16.0.57.138.1.184 111:759.6.16.6.18.103 118:61.99.8.5.16.29.0 168:55.27.15.0.64.27.423.364 275:760.54.281.2.3.261.54 395:761.13.40.10.113.19 454:762.19.4.10.108.94 714:460.45.28.2.21.74.148 800:409.211.87.33.40.18.3.40.34 906:396.46.36.11.292.37.129.105 909:45.28.373.30.4.9.45.461 926:66.6.11.30.66 927:32.4.33.42.14.42.97.42 1102:2.7 1273:1.12.141.140.159.427.763.764.765 1279:9.35.0.56.766.767 1280:270.26.158.35.25.0.205.149.0.215 1284:462.72.0.108.29.20.25 2741:187.56.0.38.75.35 3840:768.769.22.3.84.42 3843:22.13 3845:65.34.15.30.111.210.216 3972:137.4.95.39.30.43.306 132:26.181.16.35.142.770.169.374 154:40.3.5.88.12.0.53 266:86.10.149.3.29.232.172.420 270:21.117.3.23.27.341.771 333:96.772.43.179.14.4.67 381:773.774.73.12.6 485:8.463.12.7.2.30.44.125.179.134 591:62.775.206.236.62.23.29.2.62 639:78.25.26.12.141.53.92.85.438.90.776 742:302.163.40.8.0.43.123.43 760:196.777.464.92.465.30.2.14.8.95.196 811:366.49.18.130.4.64.121.129.49.366 840:778.779.445.240.12.36 866:3.23.60.98.60 931:147.10.2.47.51.21.38.265.85.780.450 993:119.24.55.13.12.67.32.83.119.781.782 1297:158.77.25.1.26.242 2720:139.48.1 2745:41.14.41.76.24.178.90 3838:44.1 3846:161.466.783.190.345.174.10.29.83 3847:202.135.40.3.40.248 3851:784.374.202.76.164.64.15.162.19.211 3852:785.272.49.43.4.121.128 3855:153.157.120.31.2.238.97 3877:65.22.1.22.393.79.61.104.220.102 3906:22.1.21.84.22.27.66 3911:293.45.34.0.34.188.45.118 3917:39.263.786.329.34.1.167 38:114.24.2.182.0.141.333.241 124:16.4.66.78.40.78.142.24.467 215:31.9.4.50.123.175.55.279.171 228:468.9.10.71.83.195.468.787 262:368.240.19.10.3.368 273:65.3.7.30.133.65.61 304:2.339.14.31.54.3 328:172.89.110.14.84.15 459:125.50.125.10.14.30.32 558:171.788.2.7.68.14 621:187.78.20.18.22.55.48.204 679:55.6.28.30.166.789 750:222.790.50.8.89.36 765:232.451.232.145.36.8.276 796:34.2.18.81.89.66.62.230.34 813:262.63.5.18.100.44.294.73 815:469.217.41.17.18.98.791.381.792.793 898:11.6.794.11 914:6.134.470.3.154 918:387.437.293.17.1.795.92.101.395.288 935:796.62.23.11.62.264 936:187.797.196.465.28.50 938:798.267.123.8.30 1007:9.0.16.68.83.263.799.800.801 1331:25.4.218.39.9.218.54.31.13.31.802 2673:803.194.25.29.66.0 3859:178.12.64.334.33.58 3880:804.805.110.206.81.0.206 20:41.180.86.0.26.90.41.1 48:153.7.45.79.31.3.1.27.63.79 59:26.77.1.17.27.113.32.806 126:109.20.16.1.41.35.127.204 242:65.36.8.7.6.2.61.807 277:6.141.30.53.5.3.71 402:70.5.51.13.29.53.124.224 421:315.808.241.113.17.15.17.94.29.809 464:14.119.307.10.27.195 482:5.224.83.151.13.42 516:6.161.117.21.17.27.42.166.138 573:471.52.283.7.39.281.31.4.50.169 689:810.811.353.31.4.28.32.43.39 703:7.180.812.165.54.218.182.54.8.28 734:49.4.8.43.68 849:1.24.2.24.30.195 939:813.19.23.47.17.47.53.814 1012:72.0.7.70.32.51.35.84.32 1015:96.4.2.9 1342:72.194.56.9.55.56 2677:359.187.1.53.108.56.472.815 3861:816.374.54.4.334.30.58 3862:817.79.22.5.473.112 4003:57.10.59.19.149.77.474.818.819 137:464.820.107.337.0.70.16.66.179 399:249.258.33.93.92.12.29.13.130.12.130 475:149.249.5.33.29.17.51 523:821.822.223.11.4.74.223 643:475.26.12.24.475 790:823.824.825.826.307.18.3.18.103.55 806:13.91.18.88.93.306 818:18.27.3.10.71.55.27.103 874:16.75.10 900:372.8.7.2 924:131.14.3.122.255.461.103 944:827.828.99.235.52.123.52.7.150.125 945:49.300.250.52.14.8 1035:5.135.19.16.38.97.27.19.53 2660:829.830.48.1 2679:172.13.41.150.91.52.44.172.422.25.81 2693:203.0.24 2778:109.4.24.39.238.68.56 2780:56.1.33.94.22.138.201.264.476 3868:210.58.43.11.46.67.65.37.210 4017:57.17.94.17.53.83 41:35.9.35.1.39.16.0.35 83:1.89.9.90.48.106.831.389 119:10.335.108.8.70.16.47 312:44.3.22.14.64.55.832 343:833.202.834.192.90.14.5.88.149.130 401:13.5.13.101.184.378 418:83.12.38.29.13.94.477.151.835.408 435:836.837.89.107.11.15.23 438:478.838.240.40.15.31.2.19 562:54.30.50.4.2.95.138 593:208.170.180.2.0.96.219 623:57.20.362.9.24.68.2.22.267.229 686:839.840.28.39.5.123 787:357.356.841.356.199.18.2.27.166.357.459 798:45.9.0.43.2.18.19.273 810:108.7.121.235.30.18.67.132.50.99.95 868:160.842.102.16.14.45 933:843.844.225.8.50.31.4 955:275.7.226.150.8 956:283.274.99.43.2.845.182.846.218 959:44.847.70.4.10.51.37 1038:848.97.8.91.0.42.214.64.849 1039:20.1.56.143.94.462.186 1397:1.77.24.25.26.25.242.850.851 2788:35.38.0.35.117.139 3871:852.259.853.31.5 3874:177.854.284.43.22.97.177.96.135.177 100:855.135.16.6.9.51 144:196.137.0.31.7.31.88 290:856.3.22.166.71.13.18.71.857 338:858.859.404.9.34.198.14.54 505:12.307.2.43.18.308 526:479.156.11.7.23 569:52.7.4.123 586:210.78.37.14.4.860.37 628:20.10.27.466 641:75.59.26.75.62.11.236 782:210.18.3.64.118.861 821:116.50.18.31.4.0.102.116 961:234.28.52.2.234 963:68.862.165.7.30.99.8 964:863.6.27.18.6.2.55.154 965:49.230.864.132.13.5.70 969:8.50.2.31 1062:213.9.480.106.107.2 1424:48.1.72.56.16.142.72.203 1425:242.57.16.51.0.76.72.865.242 3858:45.95.54.8.22.49.54.481.85.253 3881:424.236.91.100.236.156 3886:37.39.99.8.254.189.866 3887:44.284.4.29.231.44.22.64.193 4043:10.29.84.88.72.305.72 170:118.14.113.0.152.104 219:31.95.226.169.39.7.21.9.43.121.215 294:3.47.18.47.2.3.83.52 306:15.3.11.15.5.70.47.92 413:867.213.13.30.14.98 640:69.169.12.29.156.26.32.98 650:207.70.358.26.17.53 683:380.28.4.39.273.191.45 705:868.235.50.28.4.125 732:46.36.8.111.46 778:869.870.871.18.6.4.278.221 783:872.266.58.18.7.12.301.19.266 802:15.23.53.66.18.97.134 870:265.100.11.16.87.79 905:873.874.7.8 974:49.2.239.103.14.27.122.33.239.482 975:79.37.104.27.3.5.105 976:385.76.875.100.81.13.17 1070:93.32.53.32.16.276.876 1082:49.22.14.877.246.20.177.191.402.483.482 1458:24.26.0.259 1461:170.187.0.9.20.203.158 2772:57.24.57.0.270.0.287.259.878 3888:19.47.62.19.4.19 3890:192.879.34.5.101.98 3965:45.41.160.71.14.880.308 26:137.24.0.1.71.14.74.212.371.484 40:24.0.57.1.21.24 483:3.5.21.100.70.133.3.133.70 486:881.882.27.5.11.38 525:81.23.81.7.23.58.81 627:20.12.0.24.25.485.48 691:281.883.884.486.7.53.121.28.150 725:137.123.8.7.128.139.77.208 743:213.30.8.4.68.64.238.487.885.487 749:460.18.17.18.8.169 819:3.21.103.18.117.134.318.886.174 841:887.63.36.22.11 843:96.8.36.207.231.448.144.195 1094:120.33.34.0.20.441 1099:199.135.26.89.7.16 1101:888.488.298.488.30.48.16.2.355 1494:48.0.39.28.16.39.56.77.86.889 2716:41.1.77 2837:361.237.25.0.126.890.891 2854:114.1.88.35.60.161.892 2856:53.15.29.35.24.35.242 3814:483.45.30.4.45 4073:454.39.4.50.39.4.222.39.893.894.895 64:9.362.178.23.1.89.205.305.355 91:16.1.2.233.0.141.143.91.896 221:120.4.24.57.68.9.120.350 302:37.18.6.10.8.132.79.243.397 331:5.149.140.108.59.14.17 339:61.34.62.7.76.14.42.46 417:12.90.13.12.130.92.897.324.898 506:5.140.8.12.53.2.95.238.50.899 515:32.364.12.92.38.17 557:8.95.7.4.31 585:220.65.32.4.34.15.18.136.102 592:5.477.140.38.8.2.64.38 671:26.24.26.0.186.24.69.172.26.900 694:111.4.8.28.233 755:2.22.99.125.54.8 838:457.206.36.11.7.23.96 891:52.901.28.7 954:294.452.11.30.2.85.5.266.19 992:902.286.147.76.14.13.141.55.286 994:3.4.60.21.124.60.263 996:6.161.6.22.13.145.60.192 998:456.340.417.222.33.164 1108:51.86.52.26.136.247.25.34 1111:367.225.0.110.22.68.119.225.367 1122:88.113.17.25.90.43.4 1210:78.41.9.147.0.24 1295:347.165.43.18.43.31.54 1400:78.0.9.0.54.75.56.903 2694:301.48.24.60.228 2795:48.1.172.904.209 3907:489.211.63.7.62.70.73.97.163.489 3908:61.176.13.32.61.65.46.289.61.289 3909:163.394.140.17 3910:15.33.39.27.30.138.71.43.905.372 3912:19.211.19.3.85.188.369 3914:202.54.7 3916:111.176.2.175.112.173.111.277 3991:163.73.0.59 37:16.1.0.71.86.269.158 103:129.906.147.0.9.3.16.27.188.219 337:332.22.34.198.5.14.4.156.44 422:29.15.4.12.88.84.288.907 536:455.6.46.36.11.61.11.63.219.65.112 538:447.81.11.23.81 624:908.199.1.33.31.63.20.909 625:78.16.26.1.20.109.418.78 631:20.57.48.26.13.33.268.249 646:26.17.101.51.2.22.43.331.341 656:35.5.34.9.26.388 681:910.911.436.42.28.11 774:912.259.25.9.8.92.32 779:31.171.913.8.4.128.365 816:11.63.18.207.63 842:87.178.156.36.12.110.198.358 919:171.30.2.8.914 1001:96.255.63.134.146.227.143.224.915.430 1002:107.916.917.10.30.68.165.107.165.7.207 1003:918.919.472.6.88.5.33.370.476 1004:3.15.71.103.55.321.920 1005:90.12.297.149.38.108.306.268.201.13 1135:45.9.45.1.921.45.244 1136:242.26.922.923.229.319.333.924.925.926 1138:6.60.3.0.60 1239:139.9.48.0.1 1550:48.146.198.8.0.173.9.77 1560:16.85.1.41.168.927 1570:1.109.71.3.103.75 2906:181.56.159.139.57.41.86.928 3883:37.174.112.929.80.8.64.61.220.61 3918:5.88.115.91 3920:163.211.11.93.162.211.31.163.930 3921:931.71.27.33.12.74 3925:148.52.54.14 4252:343.69.194.204.86.158.75 4254:270.35.94.17.94.317.166.317 28:932.1.25.29.9.64.0.57 226:78.24.0.9.263.208.35.392 359:470.6.18.17.14.15.200.183 377:153.303.6.2 411:478.202.262.2.13.325 493:11.2.88.12.17.87 544:156.7.8.432.23.348.107 620:433.933.934.20.14.53 756:55.60.8.0.935.60.936 770:120.2.121.8 1011:6.154.132.66.90.8.60 1016:937.44.40.14.36.166.938.382.157 1017:939.166.308.134.4.21.3.50.71.369 1018:129.133.38.7.113.38 1019:19.2.51.8.54.95.297.163 1020:68.4.7.39.31.92.353.463.940 1023:941.121.180.43.2.68.93.198.191 1151:7.165.43.39.0.147.942 1466:78.295.78.137.9.122.47.1.359 1591:56.25.69.9.0.57.26.86.186.170 1602:1.147.204.127.72.0.35.257 1603:9.85.0 2937:295.943.467.186.78.75.0.25 3832:944.19.3.945.185.946.947.948.949 3834:82.103.74.6 3892:46.22.8.43.950.951 3895:65.46.112.102.71.14.34.25.952.953 3898:46.22.0.22.292 3926:79.40.17.162.83 3927:37.10.37.954.79.102.955.956 3928:177.3.84.44.261 3931:45.52.7.83.52.193 27:158.26.0.1.4.17.77.212.24.78.25 136:16.17.0.198.279.957 176:14.12.0.53.33.71 416:11.33.12.13.958 501:11.63.11.12.92.100 502:959.12.7.12.90.33.299.960.961 572:486.962.275.150.2.150.179.31.4 576:116.11.116.28.963.14.64.2.98.42.116 693:182.125.179.4.28 708:964.965.298.17.28.179.267.298 748:966.18.49.43.8.42.169 759:967.373.54.68.5.8.43.54 1030:106.107.2.28.90 1091:182.373.968.444.7.88.0.31.201.481.182 1163:105.8.30.46.0.46.145.79 1173:3.31.0.3.55 1177:969.197.970.66.190.1.131 1185:971.62.77.9.21.0.390.305.972 2990:48.55.1.56.973.974.975 3844:111.8.37 3904:61.118.449.11.111.46.292.415 3933:61.4.22.61.46.79.61 3938:37.21.12.65 3939:131.143.976 3941:160.4.53.50.290.160 3942:490.14.22.49.251.490 4022:46.6.24.74.46.66.138.977.485.338 36:479.36.1.23 579:57.4.2.201.223.213.978 644:336.69.7.26.979.980 665:469.73.57.1.26.227 712:31.471.7.28.2.93.297.29.149.31.981 730:102.104.102.37.6.8.37.27.458.279.453 1000:11.23.414 1036:474.130.83.352.91.5.164.38.296.224 1041:375.982.103.2.14.108.375.117.375 1042:491.983.174.8.55.6.21 1044:272.12.49.39.2.54.473.171 1047:492.52.493.4.8.13.30.492.493 1049:82.232.145.14.43.4.68.39 1199:984.8.165.9.110.96.290.985 1206:20.9.2.51.114.69 1217:79.244.6.0.79.65.79 1667:57.158.986.127.142.245.1 3009:0.203.168.72 3015:0.75.25.35 3019:72.25.48.0.56.25.86.181.237 3030:0.75.63.480.255 3033:109.0.245.286.344.35.344.987.988.322.989 3944:15.166.21.31.46.51.112 3946:5.258.33.91.268.135.53.59.32.40.302 4029:491.212.74.55.27.0.136.325.303 4162:12.144.208.371.158.329.990 332:277.27.10.21.14.64.80 345:251.442.14.6.278.154.991.992.484.993`.split(' ').map(l=>{const[a,b]=l.split(':');return[+a,b.split('.').map(i=>CLUBSQ[i])]}));
// Écussons inventés pour le jeu, aux couleurs des clubs : sigle/couleurs/motif
const COULQ=new Map(`Ajax Amsterdam=AJA/wr/p|Valence=VCF/wk/c|Benfica=SLB/rr/u|Lens=RCL/yr/c|Villarreal=VIL/yy/u|West Ham=WHU/mc/d|Fiorentina=FIO/pp/u|Lazio Rome=LAZ/cw/c|Galatasaray=GAL/jr/m|Newcastle=NEW/kw/r|Porto=FCP/bw/r|São Paulo=SPFC/wr/c|Aston Villa=AVFC/mc/d|Parme=PAR/yb/r|PSV Eindhoven=PSV/rw/r|Fenerbahçe=FEN/yn/r|Genoa=GEN/rn/m|Sporting Portugal=SCP/gw/r|River Plate=RIV/wr/b|Flamengo=FLA/rk/r|Everton=EVE/bw/u|Boca Juniors=BOCA/ny/c|Sampdoria=SAM/bw/c|Fulham=FUL/wk/c|Udinese=UDI/wk/r|Sunderland=SUN/rw/r|Atalanta Bergame=ATA/bk/r|Espanyol Barcelone=ESP/bw/r|Auxerre=AJA/wb/c|Schalke 04=S04/bw/u|Crystal Palace=CPFC/rb/r|Betis Séville=BET/gw/r|Santos=SAN/wk/c|Werder Brême=BRE/gw/u|Hambourg=HSV/bk/m|Beşiktaş=BJK/kw/r|Grêmio=GRE/ck/r|Real Sociedad=RSO/bw/r|Olympiakos=OLY/rw/r|Torino=TOR/mm/u|Metz=FCM/mw/c|Southampton=SOU/rw/r|Celta Vigo=CEL/cw/u|Lorient=FCL/jk/c|Feyenoord=FEY/rw/m|Saragosse=ZAR/wb/c|Wolfsburg=WOB/gw/c|Toulouse=TFC/pw/c|Sochaux=FCSM/yn/c|Cruzeiro=CRU/bw/u|Corinthians=COR/wk/c|Francfort=SGE/kr/c|Newell's Old Boys=NOB/rk/m|Watford=WAT/yk/r|Wolverhampton=WOL/jk/c|Glasgow Rangers=RAN/bw/c|Bastia=SCB/bw/u|Mönchengladbach=BMG/wg/c|Middlesbrough=MID/rw/c|RB Leipzig=RBL/wr/c|Leeds=LEE/wb/c|Leicester=LEI/bo/u|Blackburn=BLA/bw/p|Celtic Glasgow=CEL/gw/r|Portsmouth=POM/bw/u|Hellas Vérone=VER/ny/c|Dinamo Zagreb=DIN/bw/u|Istanbul Başakşehir=IBFK/jn/c|Trabzonspor=TS/mc/r|Palerme=PAL/qk/c|Stuttgart=VFB/wr/c|QPR=QPR/bw/r|Botafogo=BOT/kw/r|Alavés=ALA/bw/r|Atlético Mineiro=CAM/kw/r|Fluminense=FLU/mg/r|Bâle=FCB/rn/m|Salzbourg=RBS/wr/c|West Bromwich=WBA/nw/r|Caen=SMC/br/r|Hertha Berlin=BSC/bw/r|Internacional=INT/rw/c|Palmeiras=PAL/gw/c|Nottingham Forest=NFFC/rw/u|Le Havre=HAC/cn/m|Stoke City=STK/rw/r|Estudiantes=EST/rw/r|Getafe=GET/bb/u|Athletico Paranaense=CAP/rk/r|Majorque=MLL/rk/c|Anderlecht=RSCA/pw/c|Bologne=BOL/rn/r|La Corogne=DEP/bw/r|Cagliari=CAG/rn/m|Brighton=BHA/bw/r|Pescara=PES/cw/r|Los Angeles Galaxy=LAG/wn/b|Guingamp=EAG/rk/c|Brescia=BRE/bw/c|Vasco de Gama=VAS/kw/b|Cardiff=CAR/bw/u|Athletic Bilbao=ATH/rw/r|Malaga=MAL/cw/r|Gérone=GIR/rw/r|Las Palmas=LPA/yb/c|Vitesse Arnhem=VIT/yk/r|Al-Nassr=NAS/yb/m|Cannes=ASC/rw/c|Levante=LEV/nm/r|Brest=SB29/rw/c|Swansea=SWA/wk/c|Bolton=BOL/wn/c|Troyes=ESTAC/bw/c|Birmingham=BIR/bw/c|Panathinaïkos=PAO/gw/u|Zénith St-Pétersbourg=ZEN/cw/c|Standard de Liège=STA/rw/c|Servette Genève=SER/mw/u|Racing Club (Argentine)=RAC/cw/r|Charlton=CHA/rw/u|Chievo Vérone=CHI/yb/c|Bournemouth=BOU/rk/r|Al-Hilal=HIL/bw/u|Argentinos Juniors=ARG/rw/b|Rayo Vallecano=RAY/wr/b|Côme=COM/bw/u|Cologne=KOL/wr/c|Independiente=IND/rr/u|Châteauroux=LBC/rn/m|Reims=SDR/rw/d|Vélez Sarsfield=VEL/wb/c|Osasuna=OSA/rn/c|Hoffenheim=TSG/bw/u|Utrecht=UTR/rw/p|Burnley=BUR/mc/d|Sienne=SIE/wk/r|Grenade=GRA/rw/r|Al-Ittihad=ITT/yk/r|Nancy=ASNL/rw/b|Salernitana=SAL/mw/u|Tours=TFC/cn/c|Monza=MON/rw/p|Sion=SIO/rw/m|Antalyaspor=ANT/rw/m|Albacete=ALB/wk/c|Spartak Moscou=SPA/rw/c|Shakhtar Donetsk=SHA/jk/r|Braga=SCB/rw/d|Mayence=M05/rw/c|Sassuolo=SAS/gk/r|Empoli=EMP/bw/u|Angers=SCO/kw/r|Pérouse=PER/rw/c|Inter Miami=MIA/qk/c|New York Red Bulls=RBNY/wr/c|Groningue=GRO/gw/p|Nîmes=NO/rw/c|Le Mans=LMFC/ry/m|Al-Rayyan=RAY/rk/r|Vissel Kobe=KOB/mw/u|Eibar=EIB/nm/r|Peñarol=PEN/yk/r|Boavista=BOA/kw/r|AEK Athènes=AEK/yk/c|Dijon=DFCO/rw/c|Al-Shabab=SHB/wk/c|Hajduk Split=HAJ/wb/c|Valladolid=VLL/pw/r|Dynamo Moscou=DYN/bw/u|Club Bruges=BRU/bk/r|Brentford=BRE/rw/r|Derby County=DER/wk/c|AZ Alkmaar=AZ/rw/u|Ajaccio=ACA/rw/r|Amiens=ASC/wk/c|Al-Arabi=ARA/rw/c|Nuremberg=FCN/mw/c|Augsbourg=FCA/wr/c|Arles-Avignon=ACA/by/m|Racing Paris=RCF/cw/r|Coritiba=CFC/wg/c|Twente=TWE/rw/u|Santander=RAC/wg/c|Partizan Belgrade=PAR/kw/r|Los Angeles FC=LAFC/ko/c|Montréal=MTL/bk/r|Adana Demirspor=ADS/cn/r|Genk=GNK/bw/c|Vicence=LRV/wr/r|Al-Gharafa=GHA/yb/c|Juventude=JUV/gw/r|Colo-Colo=CC/wk/c|Sparta Prague=SPA/mw/c|Kaiserslautern=FCK/rw/c|Reading=REA/bw/r|Étoile rouge de Belgrade=ERB/rw/r|Bari=BAR/wr/c|Heerenveen=HEE/bw/r|Al-Duhail=DUH/rw/u|PAOK Salonique=PAOK/kw/r|Elche=ELC/wg/c|Lokomotiv Moscou=LOK/rg/m|Rubin Kazan=RUB/mg/m|Venise=VEN/kj/m|Baník Ostrava=BAN/bw/c|Plaisance=PIA/rw/c|Hanovre=H96/rk/c|Clermont=CF63/rb/c|Fatih Karagümrük=KAR/rk/r|San Lorenzo=SLO/rn/r|Willem II=WII/rn/r|Djurgården=DIF/cn/r|Red Star=RSFC/gw/c|Orlando City=ORL/pw/u|Nacional (Uruguay)=NAC/wb/c|Grenoble=GF38/bw/c|Chicago Fire=CHI/rw/c|Al-Ettifaq=ETT/rg/c|Al-Jazira=JAZ/rk/m|Norwich=NOR/yg/c|Rosario Central=ROS/yn/r|Pumas UNAM=PUM/no/c|Anji Makhatchkala=ANJ/yg/c|Qatar SC=QSC/yk/c|Cerezo Osaka=CER/qn/m|Gijón=SPO/rw/r|Paris FC=PFC/nc/c|Valenciennes=VAFC/rw/c|Coventry=COV/cw/u|Zurich=FCZ/wb/c|Rio Ave=RIO/gw/r|Al-Ahli=AHL/gw/u|RKC Waalwijk=RKC/yb/c|Aris Salonique=ARI/yk/c|Toronto=TFC/rs/c|Grasshopper Zurich=GCZ/bw/m|Copenhague=FCK/wb/c|Cremonese=CRE/rs/r|Wigan=WIG/bw/r|Istres=FCI/pw/c|Martigues=FCM/yr/c|Shanghai Shenhua=SHE/bw/c|Banfield=BAN/gw/r|Monterrey=MTY/nw/r|Lecce=LEC/yr/r|Reggina=REG/mw/c|Al-Ahli Dubaï=AHL/rw/u|Vitória Bahia=VIT/rk/r|Club América=AME/yn/c|Sivasspor=SIV/rw/r|Al-Sadd=SAD/wk/c|Cesena=CES/wk/c|Hebei Fortune=HEB/rb/c|Livourne=LIV/mw/u|Vitória Setúbal=VFC/gw/r|Pisa=PIS/nk/r|CSKA Sofia=CSK/rw/c|Toulon=SCT/yb/c|Swindon Town=SWI/rw/c|Atlas=ATL/rk/r|Estoril Praia=EST/yb/c|Kashima Antlers=KAS/mn/m|Huracán=HUR/wr/c|Brøndby=BRO/yb/c|Laval=LAV/jk/c|Kasımpaşa=KAS/nw/c|Sheffield Wednesday=SWFC/bw/r|Steaua Bucarest=STE/rb/m|Sheffield United=SUFC/rw/r|Defensa y Justicia=DYJ/yg/c|Évian=ETG/qb/c|Sparta Rotterdam=SPA/rw/r|Tenerife=TEN/wb/c|Nimègue=NEC/rg/c|Umm Salal=UMM/jw/c|Bursaspor=BUR/gw/r|Almería=ALM/rw/r|Cadix=CAD/yb/c|Preston=PNE/wn/c|Inter Zaprešić=ZAP/bk/c|Boulogne=USBCO/rk/r|New York City FC=NYC/cn/c|Club León=LEO/gw/c|Atlético Nacional=NAC/gw/r|Millwall=MIL/nw/u|Al-Ahli Doha=AHL/gw/c|Hércules=HER/bw/r|Leganés=LEG/bw/r|Konyaspor=KON/gw/r|Dynamo Kiev=DYN/wb/c|Fréjus=EFC/nc/c|Perth Glory=PER/pj/c|Al Qadsiah=QAD/ry/c|Hull City=HUL/jk/r|Saint-Pierroise=SPR/wr/c|Guangzhou Evergrande=GUA/rw/c|Marítimo=MAR/rg/r|Millonarios=MIL/bw/u|Al-Nasr Dubaï=NAS/bw/u|Çaykur Rizespor=RIZ/gb/m|Union Berlin=FCU/rw/c|Ipswich=IPS/bw/d|Dunkerque=USLD/bw/c|Avaí=AVA/bw/r|Padoue=PAD/wr/c|Esbjerg fB=ESB/bw/r|Sharjah=SHA/wk/c|Messine=MES/yr/c|Blackpool=BLA/jw/c|Huelva=REC/bw/r|Antwerp=RAFC/rw/c|Crotone=CRO/rn/r|Munich 1860=TSV/cw/c|Charleroi=CHA/kw/r|Talleres de Córdoba=TAL/nw/r|Barnsley=BAR/rw/c|Ancona=ANC/wr/c|América Mineiro=AME/gk/r|Düsseldorf=F95/rw/c|Créteil=USCL/bw/c|Gueugnon=GUE/yb/c|Zulte Waregem=ZWA/rg/m|HJK Helsinki=HJK/bw/r|Columbus Crew=CLB/yk/c|Ascoli Calcio=ASC/kw/r|Universidad Católica=UC/wb/c|Go Ahead Eagles=GAE/ry/c|Ankaragücü=ANK/yn/r|Lausanne=LS/bw/c|SPAL=SPAL/cw/r|Avellino=AVE/gw/c|Heracles Almelo=HER/kw/r|Politehnica Timișoara=TIM/pw/c|Malmö=MFF/cw/u|Alès=OAC/bw/c|Phoenix Rising=PHX/rk/c|Danubio=DAN/wk/b|Bahia=BAH/bw/c|Górnik Zabrze=GOR/wb/c|Beveren=BEV/yb/c|Instituto Córdoba=INS/rw/r|Yverdon-Sport=YS/gw/c|Kayserispor=KAY/yr/m|Apollon Limassol=APO/bw/c|Nagoya Grampus=NAG/rj/c|Den Bosch=DBO/bw/c|Fort Lauderdale Strikers=FTL/yr/c|CFR Cluj=CFR/mw/c|Western Sydney Wanderers=WSW/rk/r|Melbourne Victory=MVC/nw/c|FC Tokyo=TOK/br/r|Shanghai Port=SHP/rw/u|Nacional Madère=NAC/wk/r|Tigres UANL=TIG/yb/c|Figueirense=FIG/kw/r|De Graafschap=GRA/bw/r|Guimarães=VSC/wk/c|Chivas Guadalajara=CHI/rw/r|Urawa Red Diamonds=URA/rk/c|Midtjylland=FCM/kr/c|Al-Wakrah=WAK/bn/c|Louhans-Cuiseaux=LC/rb/c|Fribourg=SCF/rw/c|Real Oviedo=OVI/bw/u|Northampton Town=NOR/mw/c|Rosenborg=RBK/wk/c|San Jose Earthquakes=SJ/bk/c|Panionios=PAN/rn/m|Niort=CNFC/bw/c|Young Boys Berne=YB/yk/c|Fortuna Sittard=SIT/yg/c|Dalian Aerbin=DAL/bk/c|Karlsruhe=KSC/bw/c|Dundee United=DUN/jk/c|Beijing Guoan=BEI/gw/u|Belgrano=BEL/ck/c|Doncaster Rovers=DON/rw/r|Chieti=CHI/kg/r|Reggiana=REG/mw/c|Al Ain=AIN/pw/u|Bragantino=RBB/wr/c|Uerdingen=KFC/br/c|Modena=MOD/yb/c|Portuguesa=POR/rg/r|Sport Recife=REC/rk/r|Deportivo Cali=CAL/gw/c|Ferro Carril Oeste=FER/gw/c|Yokohama F. Marinos=YOK/br/c|Sedan=CSSA/gr/m|Triestina=TRI/rw/c|FC Séoul=SEO/rk/r|Logroñés=LOG/rw/c|Ternana=TER/rg/r|Gençlerbirliği=GEN/rk/m|Huddersfield Town=HUD/bw/r|Slavia Prague=SLA/rw/p|Larissa=LAR/mw/c|Bristol City=BRC/rw/u|PEC Zwolle=ZWO/bw/c|Waldhof Mannheim=WAL/bk/c|Cercle Bruges=CER/gk/r|FC Dallas=DAL/rw/r|Lanús=LAN/mw/u|Universidad de Chile=UDC/bw/c|Querétaro=QUE/bk/r|Los Angeles Aztecs=AZT/jw/c|Washington Diplomats=DIP/wr/c|HŠK Zrinjski Mostar=ZRI/rw/c|Lech Poznań=LEC/bw/c|Minnesota United=MIN/sc/c|Molde=MOL/bw/c|Leyton Orient=ORI/rw/c|Dorados de Sinaloa=DOR/ow/c|Platense=PLA/wn/c|LASK=LASK/kw/r|Melbourne City=MCY/cw/c|Fortaleza=FOR/rb/r|Benevento=BEN/yr/r|Kouban Krasnodar=KUB/yg/c|Libourne-Saint-Seurin=LSS/nb/c|INF Vichy=INF/bw/c|Zagreb=ZAG/wk/c|Criciúma=CRI/yk/r|CSKA Moscou=CSKA/rb/m|APOEL=APO/yb/c|Excelsior=EXC/rk/c|Oxford United=OXF/yn/c|Krasnodar=KRA/gk/c|Júbilo Iwata=JUB/cw/c|Tranmere Rovers=TRA/wb/c|Osijek=OSI/bw/c|Ponferradina=PON/bw/c|AIK Solna=AIK/kj/c|Mulhouse=FCM/rw/c|Winterthur=WIN/rw/c|La Gantoise=GNT/bw/c|Dynamo Dresden=SGD/yk/c|Craiova=CRA/bw/c|Trente=TRE/bw/c|Ravenne=RAV/yr/c|Famalicão=FAM/bw/c|Peterborough United=POS/bw/c|Hearts=HEA/mw/u|Westerlo=WES/yb/c|Omonia=OMO/gw/c|Hansa Rostock=FCH/bw/c|Sydney=SYD/cn/c|Besançon=BRC/rb/c|Levski Sofia=LEV/bw/c|Kilmarnock=KIL/bw/r|BATE Borisov=BAT/yb/c|Independiente Medellín=DIM/rb/m|Poitiers=POI/br/c|Orléans=USO/ry/c|Avranches=AVR/bw/c|Quevilly-Rouen=QRM/ry/c|Arminia Bielefeld=ARM/bw/c|Ferencváros=FTC/gw/r|Salamanca=UDS/wk/c|Cordoue=COR/gw/r|Alianza Lima=ALI/nw/r|Darmstadt=D98/bw/c|Notts County=NOT/kw/r|Luton Town=LUT/jn/c|Lokeren=LOK/wk/c|Vålerenga=VIF/br/c|Carl Zeiss Jena=JEN/yb/c|Honvéd Budapest=HON/rk/r|Sanfrecce Hiroshima=HIR/pw/c|Greuther Fürth=SGF/gw/c|Houston Dynamo=HOU/jk/c|Sabadell=SAB/cw/c|Roda JC Kerkrade=ROD/yk/c|Eintracht Braunschweig=EBS/yb/c|Alemannia Aachen=ACH/yk/r|New England Revolution=NE/nr/c|Holstein Kiel=KIE/bw/c|Persepolis=PER/rw/u|Colchester United=COL/bw/r|Spezia=SPE/wk/c|Sirens=SIR/rw/c|Saarbrücken=FCS/bk/c|Gimnàstic de Tarragona=NAS/mw/c|Rapid Vienne=RAP/gw/c|Atlanta United=ATL/rk/r|Vojvodina=VOJ/rw/m|Académica de Coimbra=AAC/kw/u|Poissy=POI/yb/c|Schaffhausen=SCH/yk/c|Aarau=AAR/wk/c|Beira-Mar=BMA/yk/c|OFI Crete=OFI/kw/c|Ibiza=IBI/cw/c|Eupen=EUP/kw/c|Varese=VAR/rw/c|Lugo=LUG/rw/r|Arsenal de Sarandí=ARS/cr/b|Aubervilliers=AUB/rw/c|St. Gallen=FCSG/gw/c|Widzew Łódź=WID/rw/c|St. Pauli=STP/nw/c|Mirandés=MIR/rk/c|Trapani=TRA/mw/c|Salford City=SAL/rw/c|Mantova=MAN/wr/b|Hibernian=HIB/gw/c|Aberdeen=ABE/rw/u|Real Salt Lake=RSL/mb/c|Guarani=GUA/gw/c|Oostende=KVO/ry/c|Jeonbuk Hyundai Motors=JEO/gw/c|Foggia=FOG/rk/r|Shimizu S-Pulse=SHI/jn/c|Rijeka=RIJ/bw/c|Grazer AK=GAK/rw/c|Cerro Porteño=CER/rb/r|Versailles 78=VER/bw/c|Bourgoin-Jallieu=FCBJ/cw/c|Kashiwa Reysol=REY/yk/c|Pau=PAU/yb/c|Toluca=TOL/rw/u|Andorra=AND/by/c|Cincinnati=CIN/bj/c|New York Cosmos=COS/gw/c|Goiás=GOI/gw/c|Al-Wahda=WAH/mw/u|Rapid București=RAP/mw/c|Milton Keynes Dons=MKD/wk/c|Wrexham=WRE/rw/c|Real Unión=RUN/wk/c|Étoile Sportive du Sahel=ESS/rw/c|Rodez AF=RAF/my/c|Plymouth Argyle=PLY/gw/c|Austria Vienne=FAK/pw/c|Dinamo București=DIN/rw/c|Gimnasia La Plata=GIM/wn/c|Örebro=ORE/wk/c`.split('|').map(l=>{const i=l.lastIndexOf('=');return[l.slice(0,i),l.slice(i+1).split('/')]}));
const TEINTES={w:'#fff',k:'#151515',r:'#d8202c',b:'#1c56b0',n:'#14224f',c:'#6fb4e8',y:'#ffd91a',o:'#d9a62e',j:'#f07d1a',g:'#0e8f4a',m:'#7d1a30',p:'#5a3a94',s:'#8d949c',q:'#f29ac0'},MOTIFS={u:'uni',p:'pal',c:'chef',m:'moitie',b:'biais',r:'raies',d:'bords'};
function ecuNom(nom){ // écusson d'un club du quiz ; gris si ses couleurs ne sont pas connues
  const i=CLUBS.findIndex(c=>c[6]&&(c[1]===nom||c[1]===({'Atlético de Madrid':'Atlético Madrid','FC Séville':'Séville'})[nom]));if(i>=0)return ecusson(i);
  const e=COULQ.get(nom);if(!e)return blason([...nom.replace(/[^\p{L}]/gu,'')].slice(0,3).join('').toUpperCase(),'#4a4d52','#5d6168','#fff','chef');
  const[x,y]=e[1],m=MOTIFS[e[2]],clair=q=>'wyocsqj'.includes(q);
  if(m==='pal'||m==='biais'||m==='raies'){const q=[x,y].find(q=>!clair(q));return blason(e[0],TEINTES[x],TEINTES[y],q?TEINTES[q]:'#151515',m)}
  return blason(e[0],TEINTES[x],TEINTES[y],clair(x)?(x!==y&&!clair(y)?TEINTES[y]:'#151515'):'#fff',m);
}
// Même carrière, club par club : toutes ces réponses sont bonnes
const JUMEAUX={"2656":[3104],"2818":[2963],"1102":[1192]};

// Sélection + 2 clubs : énigmes vérifiées dans toute la base. Ne jamais changer l'ordre ni retirer une ligne : la position sert de numéro (600001 et suivants), comme dans la table enigmes.
// pays.club.club.réponses acceptées (numéros des joueurs, la plus connue d'abord)
const ENIG=`arg.5.0.7-48 por.4.13.230 fra.13.4.232-3 arg.5.20.684 fra.3.4.9-203 ang.7.4.1-244-1287 fra.2.4.95-112 sue.0.7.0 fra.10.5.181-183 bre.15.4.231-239 ita.13.0.11-17 fra.7.13.209-161 fra.6.5.257-296 fra.26.13.3769-16-4540 cro.12.4.346 uru.11.5.256-934 fra.17.5.76 fra.2.12.97-98-123 all.4.10.370 polo.17.16.274 egy.21.11.477 fra.4.7.351 civ.1.9.149 bel.18.9.354 ita.8.14.163-71 col.3.4.192 lib.0.14.31 ned.10.7.383 nor.17.8.409 ang.12.16.507-211 fra.13.5.184-181 fra.10.4.3-53 uru.20.0.19 esp.10.9.202-448 gal.12.4.347 bel.9.8.405-1105 arg.4.0.6-25 bre.13.0.61 fra.2.5.93-94-44 ned.9.16.246 sen.11.16.496 esp.11.9.323 cam.5.15.237 esp.7.5.280-287 all.16.10.451-452 fra.1.8.151-159-1850 arg.6.8.286-330-415 fra.10.13.243-181-3 bel.7.15.426 esp.4.16.252-926 ang.7.5.284 bel.6.9.318 ukr.14.9.470 uru.7.6.340 ned.4.15.248-240-925 all.16.4.349-898 fra.24.4.3800 civ.5.8.223 fra.25.4.14-3863 fra.0.16.56-75-541 ita.13.4.241 bre.14.9.4-899-88 fra.2.9.102-127-130 chi.5.10.166 tch.9.10.443 all.16.9.471 mar.4.0.69 ang.17.4.362 fra.22.5.797-296 esp.6.7.885-359-1356 bre.9.0.5-4-88 crc.4.0.62 gab.17.10.169 all.16.12.189-493 por.5.4.233 ang.11.4.244-363-373 bre.4.7.350 gal.10.13.450 arg.13.21.763-66-768 cro.22.5.784-809 cor.23.12.827 sui.16.11.117 tog.10.8.188 fra.28.16.531-143-638 arg.9.15.469-424 ser.7.15.583 ned.13.7.886-433 ned.7.2.110 ang.5.12.307 bre.4.8.378-352 ned.7.4.247 bre.11.5.268-273 chi.13.16.272 cro.16.13.322-838 esp.6.8.329 arg.4.20.353 all.4.13.369 arg.7.8.387 all.16.7.430 uru.6.15.589-340 fra.10.30.442 all.16.2.115 fra.16.15.173 fra.2.7.195 fra.6.16.75 fra.9.12.147 fra.18.21.82 esp.0.10.30 fra.5.7.92 fra.10.28.3822-596-871 fra.12.25.3827-77 fra.14.21.52-723 fra.14.24.133-200 fra.10.26.165-596-4453 fra.18.10.596-442-628 fra.9.26.3850-3947-3093 cro.2.11.109 fra.2.16.113-638 col.6.3.191 fra.3.6.199-179-1342 jap.11.3.204 esp.11.20.314 esp.9.7.425 all.17.21.519-544-2094 jap.15.1.582 geo.20.0.682 ita.14.0.71-68-35 gha.2.9.101 esp.1.9.156 fra.3.8.159-1331-1921 arm.7.10.385 bre.21.11.719-731 fra.10.24.871-386 arg.15.0.18 fra.10.0.53-3 fra.13.12.77 tur.6.5.254 arg.11.5.258-1078 ang.9.21.441-592 ned.15.10.453 bel.11.14.574 por.6.11.888 fra.4.11.908-3 fra.10.14.152-442-243 por.9.4.193 polo.10.13.285 por.4.3.368-193-197 cro.16.15.508 arg.0.28.2655 fra.9.27.127-656 por.3.8.197-820 por.5.9.259-303-283 esp.4.13.321-364-1161 fra.3.16.537 fra.5.21.44-82 bul.12.7.194 fra.10.22.224-151 ang.7.15.429-422 dan.12.15.436 all.9.17.547 bel.17.6.548 esp.23.4.828-861-1315 fra.7.27.2665-161-2856 bre.24.5.3798 fra.4.14.324 mex.7.4.367 fra.7.10.386 bos.8.21.406 jap.17.7.431 por.18.14.607-611 fra.22.21.752-751 fra.2.11.78-638-108 mex.3.5.186 aut.16.4.355 all.23.9.446-471-547 esp.4.20.678-679-1315 fra.2.8.131 bre.15.8.187 fra.14.20.200 ned.4.14.240-250 ned.4.12.249-1579 fra.7.12.423 tch.11.2.504 bos.2.13.99 fra.14.5.146 ang.12.3.211-1026 all.21.9.356 col.10.20.697 ned.11.0.70 por.16.18.72 arg.5.4.84 fra.0.22.90-541-1864 fra.1.21.121-1550-1677 fra.9.29.138-3093 nor.3.11.185 esp.5.16.292-314 por.5.15.303-233-282 irl.11.12.419 civ.9.18.598 fra.11.16.638 arg.9.10.894 fra.5.27.1031 fra.14.29.1032 ser.9.7.120 polo.13.20.164 fra.15.6.179 bel.10.5.267 fra.5.12.296 nor.4.10.360 bre.9.10.444-5 civ.18.21.597-1661 bre.21.0.720-1859 dan.18.14.738 bel.3.7.910 esp.7.0.63 cam.0.16.86 bel.3.6.196 bre.3.11.198 rou.4.5.236 bel.6.12.335 cro.4.9.348 all.17.10.455 sui.13.10.463 dan.10.13.465 ang.9.18.466 all.9.12.481-2277 ita.17.22.545 bel.0.17.549 esp.20.0.680 rus.4.22.897 bre.7.2.114 chi.5.8.288 arg.6.11.341-1118 cro.4.10.375 tch.17.10.462 all.11.13.495 bel.1.16.535 mar.16.13.539 sui.10.23.851 bos.10.1.175 sui.13.9.208 esp.14.21.269 por.13.8.282-1804 dan.7.8.389 civ.10.11.391 bre.8.10.394-577 ang.17.7.432 esp.13.22.509 arg.20.0.676 ang.7.21.758 ang.8.15.901 sue.11.17.902 arg.8.9.903-965 ita.0.20.929 bre.0.12.60 bel.1.9.158 ned.5.16.260 ned.10.5.263-262 esp.9.21.289 col.11.16.498 ita.13.11.499-485 gha.15.14.563-2572 mli.5.21.636 usa.9.14.478 tur.14.15.571-1223 ned.13.16.433 dan.9.5.276 esp.17.10.461 bre.2.10.952 usa.10.3.207 esp.8.14.358 ang.16.7.388 por.0.14.967 usa.0.13.80 cam.15.7.590 bre.18.10.604 sen.20.9.677 sui.17.8.410 uru.13.12.511 por.17.16.542 cam.1.20.699 can.18.13.614 polo.20.15.698 mar.16.7.434 por.7.14.440 cam.2.8.669 mne.21.13.733 mli.12.22.781 cor.0.6.1013 all.0.3.65 usa.5.14.295 rou.21.15.724 arg.12.13.947 all.17.4.380 tur.18.13.764 ned.0.12.79 bre.4.2.869 fra.16.12.513 esp.8.12.986 ang.4.8.373`.split(' ').map(l=>{const[n,a,b,r]=l.split('.');return{n,a:+a,b:+b,rep:r.split('-').map(Number)}});
const PAYSE={"all":"Allemagne","ang":"Angleterre","arg":"Argentine","arm":"Arménie","aut":"Autriche","bel":"Belgique","bos":"Bosnie","bre":"Brésil","bul":"Bulgarie","cam":"Cameroun","can":"Canada","chi":"Chili","civ":"Côte d'Ivoire","col":"Colombie","cor":"Corée du Sud","crc":"Costa Rica","cro":"Croatie","dan":"Danemark","egy":"Égypte","esp":"Espagne","fra":"France","gab":"Gabon","gal":"Pays de Galles","geo":"Géorgie","gha":"Ghana","irl":"Irlande","ita":"Italie","jap":"Japon","lib":"Liberia","mar":"Maroc","mex":"Mexique","mli":"Mali","mne":"Monténégro","ned":"Pays-Bas","nor":"Norvège","polo":"Pologne","por":"Portugal","rou":"Roumanie","rus":"Russie","sen":"Sénégal","ser":"Serbie","sue":"Suède","sui":"Suisse","tch":"Rép. tchèque","tog":"Togo","tur":"Turquie","ukr":"Ukraine","uru":"Uruguay","usa":"États-Unis"},DRAPE={"arm":"<path fill=\"#d8202c\" d=\"M0 0h100v34.33H0z\"/><path fill=\"#1c3c9c\" d=\"M0 33.33h100v34.33H0z\"/><path fill=\"#f2a81d\" d=\"M0 66.66h100v34.33H0z\"/>","aut":"<path fill=\"#d8202c\" d=\"M0 0h100v34.33H0z\"/><path fill=\"#fff\" d=\"M0 33.33h100v34.33H0z\"/><path fill=\"#d8202c\" d=\"M0 66.66h100v34.33H0z\"/>","bel":"<path fill=\"#151515\" d=\"M0 0h34.33v100H0z\"/><path fill=\"#ffd91a\" d=\"M33.33 0h34.33v100H33.33z\"/><path fill=\"#e02030\" d=\"M66.66 0h34.33v100H66.66z\"/>","bos":"<path fill=\"#1c3c8c\" d=\"M0 0h100v100H0z\"/><path fill=\"#ffce1f\" d=\"M30 0h62v84z\"/><path fill=\"#fff\" d=\"M24.0 4.0L25.9 9.4L31.6 9.5L27.0 13.0L28.7 18.5L24.0 15.2L19.3 18.5L21.0 13.0L16.4 9.5L22.1 9.4Z\"/><path fill=\"#fff\" d=\"M43.0 29.0L44.9 34.4L50.6 34.5L46.0 38.0L47.7 43.5L43.0 40.2L38.3 43.5L40.0 38.0L35.4 34.5L41.1 34.4Z\"/><path fill=\"#fff\" d=\"M62.0 54.0L63.9 59.4L69.6 59.5L65.0 63.0L66.7 68.5L62.0 65.2L57.3 68.5L59.0 63.0L54.4 59.5L60.1 59.4Z\"/><path fill=\"#fff\" d=\"M81.0 79.0L82.9 84.4L88.6 84.5L84.0 88.0L85.7 93.5L81.0 90.2L76.3 93.5L78.0 88.0L73.4 84.5L79.1 84.4Z\"/>","bul":"<path fill=\"#fff\" d=\"M0 0h100v34.33H0z\"/><path fill=\"#0e9060\" d=\"M0 33.33h100v34.33H0z\"/><path fill=\"#d3202f\" d=\"M0 66.66h100v34.33H0z\"/>","cam":"<path fill=\"#0e8f4a\" d=\"M0 0h34.33v100H0z\"/><path fill=\"#d3202f\" d=\"M33.33 0h34.33v100H33.33z\"/><path fill=\"#ffd91a\" d=\"M66.66 0h34.33v100H66.66z\"/><path fill=\"#ffd91a\" d=\"M50.0 35.0L53.5 45.1L64.3 45.4L55.7 51.9L58.8 62.1L50.0 56.0L41.2 62.1L44.3 51.9L35.7 45.4L46.5 45.1Z\"/>","can":"<path fill=\"#fff\" d=\"M0 0h100v100H0z\"/><path fill=\"#d8202c\" d=\"M0 0h22v100H0zM78 0h22v100H78z\"/><path fill=\"#d8202c\" d=\"M50 20l6 12l7-4l-3 17l9-7l2 6l9-1l-5 8l4 4l-16 9l2 6l-13-2v14h-4V68l-13 2l2-6l-16-9l4-4l-5-8l9 1l2-6l9 7l-3-17l7 4z\"/>","chi":"<path fill=\"#fff\" d=\"M0 0h100v50H0z\"/><path fill=\"#d3202f\" d=\"M0 50h100v50H0z\"/><path fill=\"#1c3c8c\" d=\"M0 0h42v50H0z\"/><path fill=\"#fff\" d=\"M22.0 10.0L25.8 20.8L37.2 21.1L28.1 28.0L31.4 38.9L22.0 32.4L12.6 38.9L15.9 28.0L6.8 21.1L18.2 20.8Z\"/>","civ":"<path fill=\"#f58220\" d=\"M0 0h34.33v100H0z\"/><path fill=\"#fff\" d=\"M33.33 0h34.33v100H33.33z\"/><path fill=\"#0e8f4a\" d=\"M66.66 0h34.33v100H66.66z\"/>","col":"<path fill=\"#ffd21f\" d=\"M0 0h100v50H0z\"/><path fill=\"#1c3c8c\" d=\"M0 50h100v25H0z\"/><path fill=\"#d3202f\" d=\"M0 75h100v25H0z\"/>","cor":"<path fill=\"#fff\" d=\"M0 0h100v100H0z\"/><g transform=\"rotate(34 50 50)\"><path fill=\"#cd2e3a\" d=\"M27 50a23 23 0 0 1 46 0z\"/><path fill=\"#1a4a9c\" d=\"M27 50a23 23 0 0 0 46 0z\"/><circle cx=\"38.50\" cy=\"50\" r=\"11.50\" fill=\"#cd2e3a\"/><circle cx=\"61.50\" cy=\"50\" r=\"11.50\" fill=\"#1a4a9c\"/></g><g stroke=\"#151515\" stroke-width=\"4\"><path d=\"M15 27L28 15M20 32L33 20M72 15L85 27M67 20L80 32M15 73L28 85M20 68L33 80M72 85L85 73M67 80L80 68\"/></g>","crc":"<path fill=\"#1c2f6b\" d=\"M0 0h100v100H0z\"/><path fill=\"#fff\" d=\"M0 17h100v66H0z\"/><path fill=\"#d3202f\" d=\"M0 34h100v32H0z\"/>","cro":"<path fill=\"#d3202f\" d=\"M0 0h100v34.33H0z\"/><path fill=\"#fff\" d=\"M0 33.33h100v34.33H0z\"/><path fill=\"#1c3c8c\" d=\"M0 66.66h100v34.33H0z\"/><path fill=\"#fff\" stroke=\"#d3202f\" stroke-width=\"2\" d=\"M34 26h32v30q0 14-16 20q-16-6-16-20z\"/><path fill=\"#d3202f\" d=\"M34 27h8v10h-8z\"/><path fill=\"#d3202f\" d=\"M50 27h8v10h-8z\"/><path fill=\"#d3202f\" d=\"M42 37h8v10h-8z\"/><path fill=\"#d3202f\" d=\"M58 37h8v10h-8z\"/><path fill=\"#d3202f\" d=\"M34 47h8v10h-8z\"/><path fill=\"#d3202f\" d=\"M50 47h8v10h-8z\"/><path fill=\"#d3202f\" d=\"M42 57h8v10h-8z\"/><path fill=\"#d3202f\" d=\"M58 57h8v10h-8z\"/>","dan":"<path fill=\"#c8202f\" d=\"M0 0h100v100H0z\"/><path fill=\"#fff\" d=\"M30 0h15v100H30zM0 42h100v15H0z\"/>","egy":"<path fill=\"#c8202f\" d=\"M0 0h100v34.33H0z\"/><path fill=\"#fff\" d=\"M0 33.33h100v34.33H0z\"/><path fill=\"#151515\" d=\"M0 66.66h100v34.33H0z\"/><path fill=\"#d9a62e\" d=\"M50 37l5 5l9-3l-4 12l-6 2l2 9H44l2-9l-6-2l-4-12l9 3z\"/>","gab":"<path fill=\"#1a9a4b\" d=\"M0 0h100v34.33H0z\"/><path fill=\"#fcd116\" d=\"M0 33.33h100v34.33H0z\"/><path fill=\"#3a75c4\" d=\"M0 66.66h100v34.33H0z\"/>","gal":"<path fill=\"#fff\" d=\"M0 0h100v51H0z\"/><path fill=\"#149a48\" d=\"M0 50h100v50H0z\"/><path fill=\"#d3202f\" d=\"M14 40l10-12l8 3l5-7l3 9l8 6l2-22l12 7l12-9l-3 15l9 9l-13-1l-2 7q9 2 12 10l7-3l-4 9l5 5l-10-1q-4 7-13 5l4 9l-10-1l1-8l-12-3l-1 11l-11 1l4-11l-7-8l-10 5l2-9l-6-3l10-5l-2-5l-6 3z\"/>","geo":"<path fill=\"#fff\" d=\"M0 0h100v100H0z\"/><path fill=\"#e0202a\" d=\"M42 0h16v100H42zM0 42h100v16H0z\"/><path fill=\"#e0202a\" d=\"M18 11h6v7h7v6h-7v7h-6v-7h-7v-6h7z\"/><path fill=\"#e0202a\" d=\"M76 11h6v7h7v6h-7v7h-6v-7h-7v-6h7z\"/><path fill=\"#e0202a\" d=\"M18 69h6v7h7v6h-7v7h-6v-7h-7v-6h7z\"/><path fill=\"#e0202a\" d=\"M76 69h6v7h7v6h-7v7h-6v-7h-7v-6h7z\"/>","gha":"<path fill=\"#d3202f\" d=\"M0 0h100v34.33H0z\"/><path fill=\"#ffd21f\" d=\"M0 33.33h100v34.33H0z\"/><path fill=\"#0e7a3f\" d=\"M0 66.66h100v34.33H0z\"/><path fill=\"#151515\" d=\"M50.0 34.0L53.8 44.8L65.2 45.1L56.1 52.0L59.4 62.9L50.0 56.4L40.6 62.9L43.9 52.0L34.8 45.1L46.2 44.8Z\"/>","irl":"<path fill=\"#149a58\" d=\"M0 0h34.33v100H0z\"/><path fill=\"#fff\" d=\"M33.33 0h34.33v100H33.33z\"/><path fill=\"#f58220\" d=\"M66.66 0h34.33v100H66.66z\"/>","jap":"<path fill=\"#fff\" d=\"M0 0h100v100H0z\"/><circle cx=\"50\" cy=\"50\" r=\"27\" fill=\"#c8102e\"/>","lib":"<path fill=\"#c8202f\" d=\"M0 0h100v9.3H0z\"/><path fill=\"#fff\" d=\"M0 9.1h100v9.3H0z\"/><path fill=\"#c8202f\" d=\"M0 18.2h100v9.3H0z\"/><path fill=\"#fff\" d=\"M0 27.29h100v9.3H0z\"/><path fill=\"#c8202f\" d=\"M0 36.4h100v9.3H0z\"/><path fill=\"#fff\" d=\"M0 45.5h100v9.3H0z\"/><path fill=\"#c8202f\" d=\"M0 54.59h100v9.3H0z\"/><path fill=\"#fff\" d=\"M0 63.69h100v9.3H0z\"/><path fill=\"#c8202f\" d=\"M0 72.8h100v9.3H0z\"/><path fill=\"#fff\" d=\"M0 81.89h100v9.3H0z\"/><path fill=\"#c8202f\" d=\"M0 91h100v9.3H0z\"/><path fill=\"#1c2f6b\" d=\"M0 0h48v46H0z\"/><path fill=\"#fff\" d=\"M25.0 7.0L29.0 18.5L41.2 18.7L31.5 26.1L35.0 37.8L25.0 30.8L15.0 37.8L18.5 26.1L8.8 18.7L21.0 18.5Z\"/>","mar":"<path fill=\"#c1272d\" d=\"M0 0h100v100H0z\"/><path fill=\"none\" stroke=\"#0e6b3a\" stroke-width=\"5\" stroke-linejoin=\"round\" d=\"M50 24L66 73L24 43H76L34 73Z\"/>","mex":"<path fill=\"#0b7a45\" d=\"M0 0h34.33v100H0z\"/><path fill=\"#fff\" d=\"M33.33 0h34.33v100H33.33z\"/><path fill=\"#d3202f\" d=\"M66.66 0h34.33v100H66.66z\"/><circle cx=\"50\" cy=\"50\" r=\"11\" fill=\"none\" stroke=\"#0b7a45\" stroke-width=\"3\"/><path fill=\"#8a5a2b\" d=\"M42 48q4-9 11-6l6 2l-5 4q0 9-7 9q-6-2-5-9z\"/>","mli":"<path fill=\"#149a48\" d=\"M0 0h34.33v100H0z\"/><path fill=\"#fcd116\" d=\"M33.33 0h34.33v100H33.33z\"/><path fill=\"#d3202f\" d=\"M66.66 0h34.33v100H66.66z\"/>","mne":"<path fill=\"#d9ad45\" d=\"M0 0h100v100H0z\"/><path fill=\"#c8202f\" d=\"M8 8h84v84H8z\"/><path fill=\"#e8c15a\" d=\"M50 26l6 6l16-6l-4 16l6 10l-12 2l4 12l-12-3l-4 11l-4-11l-12 3l4-12l-12-2l6-10l-4-16l16 6z\"/>","nor":"<path fill=\"#c8202f\" d=\"M0 0h100v100H0z\"/><path fill=\"#fff\" d=\"M28 0h20v100H28zM0 40h100v20H0z\"/><path fill=\"#14285a\" d=\"M33 0h10v100H33zM0 45h100v10H0z\"/>","polo":"<path fill=\"#fff\" d=\"M0 0h100v51H0z\"/><path fill=\"#d8203a\" d=\"M0 50h100v51H0z\"/>","rou":"<path fill=\"#1c3f9c\" d=\"M0 0h34.33v100H0z\"/><path fill=\"#fcd116\" d=\"M33.33 0h34.33v100H33.33z\"/><path fill=\"#d3202f\" d=\"M66.66 0h34.33v100H66.66z\"/>","rus":"<path fill=\"#fff\" d=\"M0 0h100v34.33H0z\"/><path fill=\"#1c4fa8\" d=\"M0 33.33h100v34.33H0z\"/><path fill=\"#d3202f\" d=\"M0 66.66h100v34.33H0z\"/>","sen":"<path fill=\"#0e8f4a\" d=\"M0 0h34.33v100H0z\"/><path fill=\"#ffd91a\" d=\"M33.33 0h34.33v100H33.33z\"/><path fill=\"#e02030\" d=\"M66.66 0h34.33v100H66.66z\"/><path fill=\"#0e8f4a\" d=\"M50.0 35.0L53.5 45.1L64.3 45.4L55.7 51.9L58.8 62.1L50.0 56.0L41.2 62.1L44.3 51.9L35.7 45.4L46.5 45.1Z\"/>","ser":"<path fill=\"#c8202f\" d=\"M0 0h100v34.33H0z\"/><path fill=\"#1c3c8c\" d=\"M0 33.33h100v34.33H0z\"/><path fill=\"#fff\" d=\"M0 66.66h100v34.33H0z\"/><path fill=\"#c8202f\" stroke=\"#fff\" stroke-width=\"3\" d=\"M26 28h26v26q0 12-13 18q-13-6-13-18z\"/><path fill=\"#fff\" d=\"M36 34h6v9h7v6h-7v11h-6V49h-7v-6h7z\"/>","sue":"<path fill=\"#1266a8\" d=\"M0 0h100v100H0z\"/><path fill=\"#ffcd1f\" d=\"M28 0h20v100H28zM0 40h100v20H0z\"/>","sui":"<path fill=\"#d8202c\" d=\"M0 0h100v100H0z\"/><path fill=\"#fff\" d=\"M41 22h18v19h19v18H59v19H41V59H22V41h19z\"/>","tch":"<path fill=\"#fff\" d=\"M0 0h100v50H0z\"/><path fill=\"#d3202f\" d=\"M0 50h100v50H0z\"/><path fill=\"#1c4584\" d=\"M0 0L54 50L0 100z\"/>","tog":"<path fill=\"#0e7a4a\" d=\"M0 0h100v20.50H0z\"/><path fill=\"#ffce1f\" d=\"M0 20h100v20.50H0z\"/><path fill=\"#0e7a4a\" d=\"M0 40h100v20.50H0z\"/><path fill=\"#ffce1f\" d=\"M0 60h100v20.50H0z\"/><path fill=\"#0e7a4a\" d=\"M0 80h100v20.50H0z\"/><path fill=\"#d3202f\" d=\"M0 0h50v60H0z\"/><path fill=\"#fff\" d=\"M26.0 13.0L30.2 25.2L43.1 25.4L32.8 33.2L36.6 45.6L26.0 38.2L15.4 45.6L19.2 33.2L8.9 25.4L21.8 25.2Z\"/>","tur":"<path fill=\"#e0202a\" d=\"M0 0h100v100H0z\"/><circle cx=\"40\" cy=\"50\" r=\"24\" fill=\"#fff\"/><circle cx=\"46.72\" cy=\"50\" r=\"19.20\" fill=\"#e0202a\"/><path fill=\"#fff\" d=\"M67.5 38.5L72.5 45.5L80.8 43.1L75.8 50.1L80.6 57.2L72.4 54.6L67.1 61.4L67.1 52.8L59.0 49.8L67.2 47.1Z\"/>","ukr":"<path fill=\"#1f5fbf\" d=\"M0 0h100v51H0z\"/><path fill=\"#ffd91a\" d=\"M0 50h100v51H0z\"/>","uru":"<path fill=\"#fff\" d=\"M0 0h100v11.4H0z\"/><path fill=\"#2b6cc4\" d=\"M0 11.2h100v11.4H0z\"/><path fill=\"#fff\" d=\"M0 22.4h100v11.4H0z\"/><path fill=\"#2b6cc4\" d=\"M0 33.59h100v11.4H0z\"/><path fill=\"#fff\" d=\"M0 44.8h100v11.4H0z\"/><path fill=\"#2b6cc4\" d=\"M0 56h100v11.4H0z\"/><path fill=\"#fff\" d=\"M0 67.19h100v11.4H0z\"/><path fill=\"#2b6cc4\" d=\"M0 78.39h100v11.4H0z\"/><path fill=\"#fff\" d=\"M0 89.6h100v11.4H0z\"/><path fill=\"#fff\" d=\"M0 0h52v56H0z\"/><path fill=\"#f2b233\" transform=\"rotate(0 28 29)\" d=\"M25 12L28 4L31 12z\"/><path fill=\"#f2b233\" transform=\"rotate(45 28 29)\" d=\"M25 12L28 4L31 12z\"/><path fill=\"#f2b233\" transform=\"rotate(90 28 29)\" d=\"M25 12L28 4L31 12z\"/><path fill=\"#f2b233\" transform=\"rotate(135 28 29)\" d=\"M25 12L28 4L31 12z\"/><path fill=\"#f2b233\" transform=\"rotate(180 28 29)\" d=\"M25 12L28 4L31 12z\"/><path fill=\"#f2b233\" transform=\"rotate(225 28 29)\" d=\"M25 12L28 4L31 12z\"/><path fill=\"#f2b233\" transform=\"rotate(270 28 29)\" d=\"M25 12L28 4L31 12z\"/><path fill=\"#f2b233\" transform=\"rotate(315 28 29)\" d=\"M25 12L28 4L31 12z\"/><circle cx=\"28\" cy=\"29\" r=\"12\" fill=\"#f2b233\"/>","usa":"<path fill=\"#c8202f\" d=\"M0 0h100v11.40H0z\"/><path fill=\"#fff\" d=\"M0 11.1h100v11.40H0z\"/><path fill=\"#c8202f\" d=\"M0 22.2h100v11.40H0z\"/><path fill=\"#fff\" d=\"M0 33.3h100v11.40H0z\"/><path fill=\"#c8202f\" d=\"M0 44.4h100v11.40H0z\"/><path fill=\"#fff\" d=\"M0 55.5h100v11.40H0z\"/><path fill=\"#c8202f\" d=\"M0 66.6h100v11.40H0z\"/><path fill=\"#fff\" d=\"M0 77.7h100v11.40H0z\"/><path fill=\"#c8202f\" d=\"M0 88.8h100v11.40H0z\"/><path fill=\"#1c2f6b\" d=\"M0 0h52v56H0z\"/><path fill=\"#fff\" d=\"M14.0 5.0L15.9 10.4L21.6 10.5L17.0 14.0L18.7 19.5L14.0 16.2L9.3 19.5L11.0 14.0L6.4 10.5L12.1 10.4Z\"/><path fill=\"#fff\" d=\"M38.0 5.0L39.9 10.4L45.6 10.5L41.0 14.0L42.7 19.5L38.0 16.2L33.3 19.5L35.0 14.0L30.4 10.5L36.1 10.4Z\"/><path fill=\"#fff\" d=\"M26.0 20.0L27.9 25.4L33.6 25.5L29.0 29.0L30.7 34.5L26.0 31.2L21.3 34.5L23.0 29.0L18.4 25.5L24.1 25.4Z\"/><path fill=\"#fff\" d=\"M14.0 35.0L15.9 40.4L21.6 40.5L17.0 44.0L18.7 49.5L14.0 46.2L9.3 49.5L11.0 44.0L6.4 40.5L12.1 40.4Z\"/><path fill=\"#fff\" d=\"M38.0 35.0L39.9 40.4L45.6 40.5L41.0 44.0L42.7 49.5L38.0 46.2L33.3 49.5L35.0 44.0L30.4 40.5L36.1 40.4Z\"/>"};
