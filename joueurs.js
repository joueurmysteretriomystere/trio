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
["sev","Séville","SEV","#fff","#d4142a","#d4142a","chef"],["lev","Leverkusen","LEV","#e02020","#151515","#fff","biais"]];
// Nom/autre nom accepté:clubs
const RAW=`Zlatan Ibrahimović/zlatan/ibra:juv int fcb mil psg mun
David Beckham:mun rma mil psg
Ronaldinho:psg fcb mil
Nicolas Anelka:psg ars rma liv mci che juv
Thiago Silva:mil psg che
David Luiz:che psg ars
Ángel Di María:rma mun psg juv
Lionel Messi/leo messi:fcb psg
Neymar/neymar jr:fcb psg
Kylian Mbappé:asm psg rma
Sergio Ramos:rma psg sev
Gianluigi Buffon/gigi buffon:juv psg
Maxwell:int fcb psg
Thiago Motta:fcb atm int psg
Claude Makélélé:om rma che psg
Adrien Rabiot:psg juv om mil
Blaise Matuidi:psg juv
Moise Kean:juv psg
Mauro Icardi:int psg
Edinson Cavani:psg mun nap
Zoumana Camara:om psg len int
Lorik Cana:psg om
Modeste M'Bami:psg om
Fabrice Fiorèse:psg om ol
Frédéric Déhu:fcb psg om len
Gabriel Heinze:psg mun rma om rom
Peter Luccin:om psg atm
Stéphane Dalmat:om psg int tot len
Édouard Cissé:psg om asm
Jérôme Leroy:psg om len
Mikel Arteta:psg ars
George Weah:asm psg mil che mci om
David Ginola:psg tot
Youri Djorkaeff:asm psg int
Leonardo:psg mil
Marco Simone:mil psg asm
Christian Wörns:psg bvb lev
Florian Maurice:ol psg om
Ibrahim Ba:mil om
Jocelyn Angloma:psg om int lil
Alain Roche:om psg
Daniel Bravo:asm psg ol om
Xavier Gravelaine:psg om asm
Vikash Dhorasoo:ol mil psg
Ludovic Giuly:ol asm fcb psg rom
Jérôme Rothen:asm psg
Sylvain Distin:psg mci
Ali Benarbia:asm psg mci
Juan Pablo Sorín:juv fcb psg
Mateja Kežman:che atm psg
Péguy Luyindula:ol om psg
Mamadou Sakho:psg liv
Jérémy Ménez:asm psg mil rom
Lassana Diarra:che ars rma om psg
Hatem Ben Arfa:ol om psg lil
Christopher Nkunku:psg che mil
Kingsley Coman:psg juv bay
Jesé/jese rodriguez:rma psg
Layvin Kurzawa:asm psg
Serge Aurier:psg tot len
Lucas Moura/lucas:psg tot
Dani Alves/daniel alves:fcb juv psg sev
Keylor Navas:rma psg
Ander Herrera:mun psg
Abdou Diallo:asm bvb psg
Thilo Kehrer:psg asm
Leandro Paredes:psg juv rom
Pablo Sarabia:rma psg sev
Alessandro Florenzi:psg mil rom
Achraf Hakimi:rma bvb int psg
Georginio Wijnaldum:liv psg rom
Gianluigi Donnarumma:mil psg mci
Renato Sanches:bay psg lil rom
Milan Škriniar:int psg
Marco Asensio:rma psg
Lucas Hernández:atm bay psg
Ousmane Dembélé:bvb fcb psg
Randal Kolo Muani:psg juv tot
Bradley Barcola:ol psg liv
Xavi Simons:psg tot
Timothy Weah:psg juv om lil
Alphonse Areola:psg rma len
Lucas Digne:psg fcb lil rom
Jean-Kévin Augustin:psg asm
Javier Saviola:fcb asm rma sev
Hugo Ekitike:psg liv
Eric Maxim Choupo-Moting/choupo:psg bay
Mattéo Guendouzi:ars om
Alex:che psg mil
Mohamed Sissoko/momo sissoko:liv juv psg
Kevin Gameiro:psg atm sev
Bruno N'Gotty:ol psg mil om
Laurent Blanc:fcb om int mun nap
Éric Abidal:asm ol fcb lil
Samuel Umtiti:ol fcb lil
Karim Benzema:ol rma
Alexandre Lacazette:ol ars
Hugo Lloris:ol tot
Tanguy Ndombélé:ol tot nap
Miralem Pjanić:ol juv fcb rom
Mahamadou Diarra:ol rma asm
Michael Essien:ol che rma mil
Florent Malouda:ol che
Sonny Anderson:om asm fcb ol
Grégory Coupet:ol atm psg
Edmílson:ol fcb
Tiago Mendes/tiago:che ol juv atm
Bafétimbi Gomis:ol om
Aly Cissokho:ol liv
Dejan Lovren:ol liv
Memphis Depay/memphis:mun ol fcb atm
Mariano Díaz/mariano:rma ol sev
Ferland Mendy:ol rma
Corentin Tolisso:ol bay
Rafael da Silva/rafael:mun ol
Jérôme Boateng:mci bay ol
Lucas Paquetá:mil ol
Xherdan Shaqiri:bay int liv ol
Emerson Palmieri/emerson:che ol om rom
Ainsley Maitland-Niles:ars ol rom
Nemanja Matić:che mun ol rom
Jordan Veretout:om ol rom
Kim Källström:ol ars
Steed Malbranque:ol tot
Jérémie Bréchet:ol int
Jérémy Toulalan:ol asm
Mathieu Bodmer:ol psg lil
Loïc Rémy:ol om che lil len
Moussa Dembélé:ol atm
Islam Slimani:asm ol
Malo Gusto:ol che
Rayan Cherki:ol mci
Jeff Reine-Adélaïde:ars ol len
Yoann Gourcuff:mil ol
Jérémy Morel:om ol
Mathieu Valbuena:om ol
Clinton N'Jie:ol tot om
Duje Ćaleta-Car:om ol
Frank Lebœuf/leboeuf/frank leboeuf:che om
Marcel Desailly:om mil che
Didier Deschamps:om juv che
Éric Cantona:om mun
Chris Waddle:tot om
Jean-Pierre Papin/jpp:om mil bay
Alen Bokšić:om juv
Fabien Barthez:om asm mun
Christophe Dugarry:mil fcb om
William Gallas:om che ars tot
Robert Pirès:om ars
Didier Drogba:om che
Franck Ribéry:om bay
Samir Nasri:om ars mci sev
Mathieu Flamini:om ars mil
Djibril Cissé:liv om
Boudewijn Zenden:fcb che liv om
Taye Taiwo:om mil
César Azpilicueta:om che atm sev
Joey Barton:mci om
Michy Batshuayi:om che bvb
Benjamin Mendy:om asm mci
Luiz Gustavo:bay om
Patrice Évra:asm mun juv om
Adil Rami:mil om lil sev
Mario Balotelli:int mci mil liv om
Arkadiusz Milik:om juv nap lev
William Saliba:om ars
Alexis Sánchez/alexis:fcb ars mun int om sev
Nuno Tavares:ars om
Eric Bailly:mun om
Pierre-Emerick Aubameyang/auba:asm bvb ars fcb che om lil mil
Renan Lodi:atm om
Pierre-Emile Højbjerg/hojbjerg:bay tot om
Mason Greenwood:mun om
Benjamin Pavard:bay int om lil
Emerson Royal/emerson:fcb tot mil
Sead Kolašinac:ars om
Javier Manquillo:atm liv om
Luis Henrique:om int
Angel Gomes:mun om lil
Geoffrey Kondogbia:asm int atm om len sev
Fernando Morientes:rma asm liv om
Thierry Henry:asm juv ars fcb
David Trezeguet:asm juv
Emmanuel Petit/manu petit:asm ars fcb che
Lilian Thuram:asm juv fcb
John Arne Riise:asm liv rom
Rafael Márquez/rafa marquez:asm fcb
Maicon:asm int mci rom
Emmanuel Adebayor:asm ars mci rma tot
Jürgen Klinsmann:int asm tot bay
Oliver Bierhoff:mil asm
Radamel Falcao:atm asm mun che
James Rodríguez/james:asm rma bay
Ricardo Carvalho:che rma asm
Dimitar Berbatov:tot mun asm lev
Anthony Martial:ol asm mun sev
Yannick Carrasco:asm atm
Bernardo Silva:asm mci rma
Fabinho:rma asm liv
Thomas Lemar:asm atm
Tiémoué Bakayoko:asm che mil nap
Stephan El Shaarawy:mil asm rom
Cesc Fàbregas/cesc:ars fcb che asm
Aurélien Tchouaméni:asm rma
Takumi Minamino:liv asm
Stevan Jovetić:mci int asm sev
Alexander Nübel:bay asm
Folarin Balogun:ars asm
Denis Zakaria:juv che asm
Paul Pogba:mun juv asm
Ansu Fati:fcb asm
Eric Dier:tot bay asm
Benoît Badiashile:asm che nap
Axel Disasi:asm che
Gelson Martins:atm asm
Keita Baldé:asm int
Pietro Pellegri:asm mil
Christian Vieri:juv atm int mil asm
Flavio Roma:asm mil
Marco Di Vaio:juv asm
Victor Ikpeba:asm bvb
Enzo Scifo:int asm
Philippe Christanval:asm fcb om
Yaya Touré:asm fcb mci
Sébastien Squillaci:asm ol ars sev
Gaël Givet:asm om
Camel Meriem:om asm
Nenê:asm psg
Park Chu-young/park:asm ars
Eiður Guðjohnsen/eidur gudjohnsen/gudjohnsen:che fcb asm tot
Cristiano Ronaldo/cristiano/cr7:mun rma juv
Ronaldo/ronaldo nazario/r9:fcb int rma mil
Zinédine Zidane/zizou:juv rma
Luís Figo:fcb rma int
Luis Enrique:rma fcb
Michael Laudrup:juv fcb rma
Gheorghe Hagi:rma fcb
Samuel Eto'o:rma fcb int che
Rivaldo:fcb mil
Roberto Carlos:int rma
Clarence Seedorf:rma int mil
Fabio Cannavaro:int juv rma nap
Emerson/emerson ferreira:juv rma mil rom lev
Patrick Vieira:mil ars juv int mci
Michael Owen:liv rma mun
Jonathan Woodgate:rma tot
Arjen Robben:che rma bay
Ruud van Nistelrooy:mun rma
Wesley Sneijder:rma int
Rafael van der Vaart:rma tot
Klaas-Jan Huntelaar:rma mil
Kaká:mil rma
Xabi Alonso:liv rma bay
Álvaro Arbeloa:rma liv
Arda Turan:atm fcb
David Villa:fcb atm
Luis Suárez:liv fcb atm
Antoine Griezmann:atm fcb
Javier Mascherano:liv fcb
Deco:fcb che
Mark van Bommel:fcb bay mil
Alexander Hleb:ars fcb
Marc Overmars:ars fcb
Giovanni van Bronckhorst:ars fcb
Gianluca Zambrotta:juv fcb mil
Martín Cáceres:fcb juv sev
Alex Song:ars fcb
Thomas Vermaelen:ars fcb rom
Philippe Coutinho:int liv fcb bay
Bojan Krkić/bojan:fcb mil rom
Paco Alcácer:fcb bvb
Kevin-Prince Boateng:tot bvb mil fcb
Arturo Vidal:juv bay fcb int lev
Arthur Melo/arthur:fcb juv liv
Robert Lewandowski/lewa:bvb bay fcb
Franck Kessié:mil fcb
Andreas Christensen:che fcb
Marcos Alonso:rma che fcb
Ferran Torres:mci fcb psg
Eric García:mci fcb
Gerard Piqué:mun fcb
İlkay Gündoğan/ilkay gundogan/gundogan:bvb mci fcb
João Cancelo:int juv mci bay fcb
João Félix:atm che fcb mil
Marcus Rashford:mun fcb
Wojciech Szczęsny:ars juv fcb rom
Sergio Agüero/kun aguero:atm mci fcb
Víctor Valdés:fcb mun
Claudio Bravo:fcb mci
Pedro/pedro rodriguez:fcb che rom
Nolito:fcb mci sev
Giovani dos Santos:fcb tot
Thiago Alcântara/thiago:fcb bay liv
Marc Cucurella:fcb che rma
Gerard Deulofeu:fcb mil sev
Sergiño Dest:fcb mil
Clément Lenglet:fcb tot atm sev
Patrick Kluivert:mil fcb lil
Michael Reiziger:mil fcb
Winston Bogarde:mil fcb che
Edgar Davids:mil juv fcb int tot
Henrik Larsson:fcb mun
Júlio Baptista:rma ars rom sev
Ricardo Quaresma:fcb int che
Demetrio Albertini:mil atm fcb
Maxi López:fcb mil
Mark Hughes:mun fcb bay che
Gary Lineker:fcb tot
Steve Archibald:tot fcb
Bernd Schuster:fcb rma atm lev
Dani García Lara/dani:rma fcb
Albert Celades:fcb rma
Simão Sabrosa/simao:fcb atm
Luis García:fcb atm liv
Pepe Reina:fcb liv bay mil nap
Sergi Barjuán/sergi:fcb atm
Santiago Solari:atm rma int
Juanfran:rma atm
Thibaut Courtois:atm che rma
Diego Costa:atm che
Filipe Luís:atm che
Álvaro Morata:rma juv che atm mil
Mario Mandžukić:bay atm juv mil
Fernando Torres:atm liv che mil
Theo Hernández:rma mil
Marcos Llorente:rma atm
Kieran Trippier:tot atm mci
Saúl Ñíguez/saul:atm che sev
Matheus Cunha:atm mun
Rodri/rodrigo hernandez:atm mci fcb
Julián Álvarez:mci atm
Conor Gallagher:che atm tot
Gabriel Paulista:ars atm
Šime Vrsaljko:atm int
Alessio Cerci:mil atm rom
Toby Alderweireld:atm tot
Sokratis Papastathopoulos/sokratis:mil bvb ars
Maniche:che int atm
Costinha:asm atm
Diego Ribas/diego:juv atm
Diego Forlán:mun atm int
Maxi Rodríguez:atm liv
José Antonio Reyes/jose reyes:ars rma atm sev
Jimmy Floyd Hasselbaink:atm che
Paulo Futre:atm om mil
Hugo Sánchez:atm rma
Luka Modrić:tot rma mil
Gareth Bale:tot rma
Mateo Kovačić:int rma che mci
Toni Kroos:bay rma lev
Casemiro:rma mun
Raphaël Varane:rma mun len
Danilo:rma mci juv
Gonzalo Higuaín:rma juv mil che nap
Eden Hazard:che rma lil
David Alaba:bay rma
Antonio Rüdiger:che rma rom
Luka Jović:rma mil
Brahim Díaz/brahim:mci rma mil
Sergio Reguilón:rma tot atm mun sev
Martin Ødegaard/martin odegaard/odegaard:rma ars
Dani Ceballos:rma ars
Jude Bellingham:bvb rma
Trent Alexander-Arnold/trent/arnold:liv rma
Dean Huijsen:juv rma rom
Juan Cuadrado:che juv int
Nuri Şahin:bvb rma liv
Javier Hernández/chicharito:mun rma sev lev
Fábio Coentrão:rma asm
Sami Khedira:rma juv
Mesut Özil:rma ars
Esteban Cambiasso:rma int
Walter Samuel:rma int rom
Steve McManaman:liv rma mci
Flávio Conceição:bvb rma
Davor Šuker:rma ars sev
Christian Panucci:mil rma int che asm rom
Fernando Redondo:rma mil
Robinho:rma mci mil
Antonio Cassano:rma mil int rom
Christoph Metzelder:bvb rma
Jerzy Dudek:liv rma
Hamit Altıntop/hamit altintop/altintop:bay rma
Robin van Persie/rvp:ars mun
Danny Welbeck:mun ars che
Henrikh Mkhitaryan:bvb mun ars int rom
Mikaël Silvestre:int mun ars
Carlos Tevez:mun mci juv
Owen Hargreaves:bay mun mci
Peter Schmeichel:mun mci
Andy Cole:ars mun mci
Kolo Touré:ars mci liv
Gaël Clichy:ars mci
Bacary Sagna:ars mci
Gabriel Jesus:mci ars fcb
Oleksandr Zinchenko:mci ars
Raheem Sterling:liv mci che ars
James Milner:mci liv
Daniel Sturridge:mci che liv
Craig Bellamy:liv mci
Frank Lampard:che mci
Shaun Wright-Phillips:mci che
Wayne Bridge:che mci
Scott Sinclair:che mci
Cole Palmer:mci che
Kevin De Bruyne/kdb:che mci nap
Edin Džeko:mci int rom
Kyle Walker:tot mci mil
Leroy Sané:mci bay
Erling Haaland:bvb mci
Manuel Akanji:bvb mci int
Tijjani Reijnders:mil mci
Aleksandar Kolarov:mci int rom
Stefan Savić:mci atm
Roque Santa Cruz:bay mci
Martín Demichelis:bay mci atm
Dietmar Hamann:bay liv mci
Robbie Fowler:liv mci
David James:liv mci
Robbie Keane:int liv tot
Michael Carrick:tot mun
Teddy Sheringham:tot mun
Paul Ince:mun int liv
Louis Saha:mun tot
Juan Sebastián Verón:mun che int
Juan Mata:che mun
Romelu Lukaku:che mun int nap rom
Mason Mount:che mun
Matteo Darmian:mun int mil
Ashley Young:mun int
Bastian Schweinsteiger/schweini:bay mun
Shinji Kagawa:bvb mun
Jadon Sancho:bvb mun che
Matthijs de Ligt:juv bay mun
Noussair Mazraoui:bay mun
Marcel Sabitzer:bay mun bvb
Christian Eriksen:tot int mun
Mark Bosnich:mun che
Jaap Stam:mun mil
Manuel Ugarte:psg mun
Diogo Dalot:mun mil
Ashley Cole:ars che rom
Olivier Giroud:ars che mil lil
Petr Čech:che ars
Willian:che ars
Jorginho:che ars nap
Kai Havertz:che ars lev
Yossi Benayoun:liv che ars
Kepa Arrizabalaga/kepa:che rma ars
Noni Madueke:che ars
Aaron Ramsey:ars juv
Lukas Podolski:bay ars int
Serge Gnabry:ars bay
Dennis Bergkamp:int ars
Nwankwo Kanu:int ars
Jens Lehmann:mil bvb ars
Sol Campbell:tot ars
David Bentley:ars tot
Alex Oxlade-Chamberlain/chamberlain/oxlade:ars liv
Lucas Torreira:ars atm
Héctor Bellerín:ars fcb
Mikel Merino:bvb ars
Tomáš Rosický:bvb ars
Stephan Lichtsteiner:juv ars lil
Thomas Partey:atm ars
Nicklas Bendtner:ars juv
Joe Cole:che liv lil
Raul Meireles:liv che
Victor Moses:che liv int
Hernán Crespo:int mil che
Andriy Shevchenko:mil che
Michael Ballack:bay che lev
Claudio Pizarro:bay che
Carlo Cudicini:che tot mil
Glen Johnson:che liv
Scott Parker:che tot
Dominic Solanke:che liv tot
Mohamed Salah/mo salah:che liv rom
Christian Pulisic:bvb che mil
Fikayo Tomori:che mil
Ruben Loftus-Cheek:che mil
Timo Werner:che tot
Nathan Aké:che mci
Oriol Romeu:fcb che
Marco van Ginkel:che mil
Alberto Aquilani:liv juv mil rom
Nicolas Jackson:che bay
Gianluca Vialli:juv che
Ruud Gullit:mil che
Pierluigi Casiraghi:juv che
Gustavo Poyet/gus poyet:che tot
Peter Crouch:tot liv
Jamie Redknapp:liv tot
Christian Ziege:bay mil liv tot
Jermaine Pennant:ars liv
Emre Can:bay liv juv bvb lev
Sadio Mané:liv bay
Ryan Gravenberch:bay liv
Luis Díaz:liv bay
Federico Chiesa:juv liv
Karl-Heinz Riedle:bvb liv
Markus Babbel:bay liv
Ian Rush:liv juv
Jari Litmanen:fcb liv
Milan Baroš:liv ol
Suso:liv mil sev
Fabio Borini:che liv mil rom
Harry Kane:tot bay
Ivan Perišić:bvb bay int tot
Fernando Llorente:juv tot nap sev
Dejan Kulusevski:juv tot
Rodrigo Bentancur:juv tot
João Palhinha:bay tot
Mathys Tel:bay tot
Vedran Ćorluka:mci tot lev
Brad Friedel:liv tot
Roberto Soldado:rma tot
Paulinho:tot fcb
Radu Drăgușin:juv tot
Mats Hummels:bay bvb rom
Mario Götze:bvb bay
Niklas Süle:bay bvb
Lothar Matthäus:bay int
Andreas Brehme:bay int
Karl-Heinz Rummenigge:bay int
Andreas Möller:bvb juv
Jürgen Kohler:bay juv bvb
Stefan Reuter:bay juv bvb
Matthias Sammer:int bvb
Paulo Sousa:juv bvb int
Thomas Helmer:bay bvb
Bixente Lizarazu:bay om
Luca Toni:bay juv rom
Lúcio:bay int juv lev
Massimo Oddo:mil bay nap
Daniel Van Buyten:om mci bay
Zé Roberto:rma bay lev
Willy Sagnol:asm bay
Sebastian Rode:bay bvb
Medhi Benatia:bay juv rom om
Douglas Costa:bay juv
Tanguy Nianzou:psg bay sev lil
Raphaël Guerreiro:bvb bay
Yann Sommer:bay int
Thomas Häßler/thomas hassler/hassler:juv bvb rom
Ciro Immobile:juv bvb sev
Márcio Amoroso:bvb mil
André Schürrle:che bvb lev
Axel Witsel:bvb atm
Thomas Meunier:psg bvb lil
Ian Maatsen:che bvb
Carney Chukwuemeka:che bvb
Jan Koller:bvb asm
Roberto Baggio:juv mil int
Andrea Pirlo:int mil juv
Filippo Inzaghi/pippo inzaghi:juv mil
Leonardo Bonucci:int juv mil
Angelo Peruzzi:juv int rom
Christian Abbiati:mil juv atm
Alessandro Matri:mil juv
Marco Borriello:mil juv rom
Marco Storari:mil juv nap
Giampaolo Pazzini:int mil
Sulley Muntari:int mil
Giuseppe Favalli:int mil
Francesco Coco:mil fcb int
Thomas Helveg:mil int
Cristian Brocchi:int mil
Mattia De Sciglio:mil juv ol
Kwadwo Asamoah:juv int
Manuel Locatelli:mil juv
Hakan Çalhanoğlu:mil int lev
Francesco Acerbi:mil int
Antonio Candreva:juv int
Divock Origi:liv mil lil
Antonio Nocerino:juv mil
José Sosa:bay atm mil nap
Sylvinho/silvinho:ars fcb mci
Vampeta:psg int
Taribo West:int mil
Mohamed Kallon:int asm
Mancini/amantino mancini:int mil rom
Yuto Nagatomo:int om
Nemanja Vidić:mun int
Felipe Melo:juv int
Alex Telles:int mun sev
Miranda:atm int
Éver Banega:int atm sev
Rafinha/rafinha alcantara:fcb int psg
Diego Godín:atm int
André Onana:int mun
Niclas Füllkrug:bvb mil
Tammy Abraham:che mil rom
Ismaël Bennacer:ars mil om
Idrissa Gueye/gana gueye:lil psg
Yohan Cabaye:lil psg
Mathieu Debuchy:lil ars
Gervinho:lil ars rom
Salomon Kalou:che lil
Jean II Makoun/makoun:lil ol
Kader Keïta/abdul kader keita:lil ol
Christophe Landrin:lil psg
Stathis Tavlaridis:ars lil
Dimitri Payet:lil om
Gabriel Magalhães/gabriel:lil ars
Nicolas Pépé:lil ars
Victor Osimhen:lil nap
Rafael Leão:lil mil
Mike Maignan:lil mil psg
Thiago Mendes:lil ol
Boubakary Soumaré:lil sev
Tiago Djaló:lil juv mil
Jonathan Ikoné:psg lil
Leny Yoro:lil mun
Jonathan David:lil juv atm
Rémy Cabella:om lil
Jérémy Pied:ol lil
Nabil Bentaleb:tot lil
André Gomes:fcb lil
Adam Ounas:nap lil
Reinildo Mandava/reinildo:lil atm
Sébastien Corchia:lil sev
Djibril Sidibé:lil asm
Soualiho Meïté:lil asm mil
David Rozehnal:psg lil
Pierre-Alain Frau:ol len psg lil
Benoît Cheyrou:lil om
Bruno Cheyrou:lil liv om
Pascal Cygan:lil ars
Éric Carrière:ol len
Mickaël Landreau:psg lil
Antoine Sibierski:lil len mci
Edon Zhegrova:lil juv
Mitchel Bakker:psg lev lil
Timothée Kolodziejczak:len ol sev
Jean-Alain Boumsong:juv ol
Seydou Keita:om len sev fcb rom
Kanga Akalé:len om
Alou Diarra:len ol om liv bay
El Hadji Diouf:len liv
Rigobert Song:len liv
Valérien Ismaël:len bay
Tony Vairelles:len ol
Vladimír Šmicer:len liv
Jocelyn Blanchard:juv len
Charles-Édouard Coridon:len psg
Adel Taarabt:len tot mil
Jonathan Clauss:len om
Facundo Medina:len om lev
Elye Wahi:len om
Kevin Danso:len tot
Abdukodir Khusanov:len mci
Brice Samba:om len
Arnaud Kalimuendo:psg len
Neil El Aynaoui:len rom
Florian Thauvin:om len lil
Malang Sarr:che asm len
Ruben Aguilar:asm len
Andy Diouf:len int
Nampalys Mendy:asm len
Gaël Kakuta:che len sev
Corentin Jean:asm len
Thorgan Hazard:len bvb che
Vitorino Hilton/hilton:len om
Milan Biševac:len psg ol
Bonaventure Kalou:psg len
Nadir Belhadj:ol len
Radek Bejbl:atm len
Pascal Nouma:psg lil len om
Marc-Vivien Foé:len ol mci
Pierre Laigle:len ol
Philippe Vercruysse:len om
Titi Camara:len om liv
Olivier Dacourt:len rom int
Benoît Assou-Ekotto/assou ekotto:len tot
Loïc Badé:len sev lev
Ezequiel Lavezzi:nap psg
Kalidou Koulibaly:nap che
Raúl Albiol:rma nap
José Callejón:rma nap
Fabián Ruiz/fabian:nap psg
Kim Min-jae/kim:nap bay
Khvicha Kvaratskhelia/kvara/kvaradona:nap psg
Walter Gargano:nap int
Diego Maradona:fcb nap sev
Ciro Ferrara:nap juv
Gianfranco Zola:nap che
Daniel Fonseca:nap rom juv
André Cruz:nap mil
Goran Pandev:int nap
Fabio Quagliarella:nap juv
Emanuele Giaccherini:juv nap
Marko Rog:nap sev
Matteo Politano:int nap rom
Juan Jesus:int rom nap
Mário Rui:rom nap
Kostas Manolas:rom nap
David Ospina:ars nap
Piotr Zieliński:nap int
André-Frank Zambo Anguissa/anguissa/zambo:om nap
Giacomo Raspadori:nap atm
Scott McTominay:mun nap
Billy Gilmour:che nap
Leonardo Spinazzola:juv rom nap
Rasmus Højlund/hojlund:mun nap
Hugo Campagnaro:nap int
Morgan De Sanctis:juv sev nap rom asm
Henrique Buss/henrique:lev nap fcb
Vlad Chiricheș:tot nap
Nathaniel Chalobah:che nap
Marcelo Zalayeta:juv nap sev
Luca Cigarini:nap sev
Paolo Di Canio:juv nap mil
Benito Carbone:nap int
Roberto Ayala:nap mil
Nicola Amoruso:juv nap
Fabio Pecchia:nap juv
Matías Silvestre:int mil
Pablo Armero:nap mil
Alisson Becker/alisson:rom liv
Marquinhos:rom psg
Gabriel Batistuta/batigol:rom int
Cafu:rom mil
Philippe Mexès:rom mil
Cristian Chivu:rom int
Jonathan Zebina:rom juv
Marco Delvecchio:rom int
Diego Fuser:mil rom
Ruggiero Rizzitelli:rom bay
Rudi Völler:rom om lev
Cicinho:rma rom
Doni:rom liv
Juan:lev rom
Mirko Vučinić:rom juv
Nicolás Burdisso:int rom
Adriano Leite/adriano:int rom
Pablo Osvaldo/dani osvaldo:rom juv int
Érik Lamela:rom tot sev
Simon Kjær/kjaer:rom lil sev mil
Fernando Gago:rma rom
Mattia Destro:rom mil int
Dodô:rom int
Kevin Strootman:rom om
Adem Ljajić:rom int
Radja Nainggolan:rom int
Michel Bastos:ol lil rom
Mapou Yanga-Mbiwa/yanga mbiwa:rom ol
Iago Falque:tot rom juv
Diego Perotti:sev rom
Federico Fazio:sev tot rom
Patrik Schick:rom lev
Maxime Gonalons:ol rom sev
Steven Nzonzi:sev rom
Javier Pastore:psg rom
Davide Santon:int rom
Bryan Cristante:mil rom
Pau López:rom om tot
Amadou Diawara:nap rom
Chris Smalling:mun rom
Davide Zappacosta:che rom
Nikola Kalinić:mil atm rom
Carles Pérez:fcb rom
Borja Mayoral:rma rom
Paulo Dybala:juv rom
Zeki Çelik:lil rom juv
Sardar Azmoun:lev rom
Houssem Aouar:ol rom
Angeliño:mci rom
Matías Soulé:juv rom
Mario Hermoso:atm rom lev
Alexis Saelemaekers:mil rom
Leon Bailey:lev rom
Kostas Tsimikas:liv rom
Donyell Malen:bvb rom
Shabani Nonda:asm rom
John Carew:rom ol
Abel Xavier:liv rom
Paulo Sérgio:lev rom bay
Iván Zamorano:sev rma int
Luigi Di Biagio:rom int
Mido:rom tot om
Frédéric Kanouté:ol tot sev
Adriano Correia/adriano:sev fcb
Christian Poulsen:sev juv liv
Ivan Rakitić:sev fcb
Álvaro Negredo:sev mci rma
Jesús Navas:sev mci
Carlos Bacca:sev mil
Grzegorz Krychowiak:sev psg
Vitolo:sev atm
Aleix Vidal:sev fcb
Luciano Vietto:atm sev
Stéphane Mbia:om sev
Alberto Moreno:sev liv
Sergio Rico:sev psg
Wissam Ben Yedder:sev asm
André Silva:mil sev
Jules Koundé:sev fcb
Lucas Ocampos:asm om sev mil
Fernando Reges/fernando:mci sev
Luuk de Jong:sev fcb
Isco:rma sev
Adnan Januzaj:mun bvb sev
Thomas Delaney:bvb sev
Karim Rekik:mci om sev
Bryan Gil:sev tot
Kelechi Iheanacho:mci sev
Albert Sambi Lokonga/sambi:ars sev
Diego Simeone:sev atm int
Robert Prosinečki:rma fcb sev
Enzo Maresca:juv sev
Gary Medel:sev int
Emir Spahić:lev sev
Khalid Boulahrouz:che sev
Ernesto Chevantón:asm sev
Didier Zokora:tot sev
Piotr Trochowski:bay sev
Marko Marin:che sev
Denis Suárez:mci fcb ars sev
Munir El Haddadi/munir:fcb sev
Rony Lopes:mci asm lil sev
Joaquín Correa:sev int om
Sandro Ramírez/sandro:fcb sev
Óliver Torres:atm sev
Lucien Agoumé:int sev
José Mari:sev atm mil
Fernando Navarro:fcb sev
Son Heung-min/son:lev tot
Dani Carvajal:lev rma
Jonathan Tah:lev bay
Julian Brandt:lev bvb
Kevin Volland:lev asm
Sven Bender:bvb lev
Bernd Leno:lev ars
Benjamin Henrichs:lev asm
Gonzalo Castro:lev bvb
Ömer Toprak:lev bvb
Kevin Kampl:bvb lev
Robert Kovač:lev bay juv bvb
Niko Kovač:lev bay
Sami Hyypiä:liv lev
Hans-Jörg Butt/jorg butt:lev bay
Andriy Voronin:lev liv
Tin Jedvaj:rom lev
Moussa Diaby:psg lev
Florian Wirtz:lev liv
Jeremie Frimpong:lev liv
Timothy Fosu-Mensah:mun lev
Piero Hincapié:lev ars
Yacine Adli:psg mil
Callum Hudson-Odoi:che lev
Granit Xhaka:ars lev
Jonas Hofmann:bvb lev
Josip Stanišić:bay lev
Nordi Mukiele:psg lev
Martin Terrier:ol lev lil
Aleix García:mci lev
Jarell Quansah:liv lev
Malik Tillman:bay lev
Eliesse Ben Seghir:asm lev
Claudio Echeverri:mci lev
Lucas Vázquez:rma lev
Roque Júnior:mil lev
Vratislav Greško:lev int
Landon Donovan:lev bay
Jamie Gittens/bynoe gittens:bvb che
Marc Bartra:fcb bvb
Rachid Ghezzal:ol asm
Thiago Almada:ol atm
Endrick:rma ol
Giovane Élber/elber:bay ol mil
Sylvain Wiltord:ars ol om
Fabio Grosso:int ol juv
Jérémy Berthod:ol asm
Rémi Garde:ol ars
Dante:lil bay
Georges-Kévin Nkoudou/nkoudou:om tot asm
Giovani Lo Celso:psg tot
Matt Doherty:tot atm
Yves Bissouma:lil tot
Nacer Chadli:tot asm
Steffen Freund:bvb tot
Gheorghe Popescu/gica popescu:tot fcb
Pep Guardiola/josep guardiola/josep guardiola sala:fcb rom
Carlo Ancelotti/carlo michelangelo ancelotti:mil rom
David de Gea/de gea:atm mun
Edwin van der Sar:mun juv
Jordan Henderson/jordan brian henderson:che liv
Diogo Jota/jota:atm liv
Giorgio Chiellini/chiellini:juv rom
Paolo Rossi:juv mil
Dino Zoff/zoff:juv nap
Salvatore Schillaci/toto schillaci:juv int
Giuseppe Meazza/guiseppe meazza:juv mil int
Emiliano Martínez/damian emiliano martinez/dibu/emi martinez:che ars
Joe Hart:mci tot
Sergio Romero/sergio german romero:asm mun
Denis Cheryshev/denis cerysev:rma sev
Paul Breitner/breitner/breitner paul/p breitner/polo breitner:rma bay
Alexandre Pato/alex pato/pato:che mil
Fabio Capello:juv mil rom
John Stones:mci int
Alexander Isak:liv bvb
Enzo Jeremías Fernández/enzo fernandez:mci che
Daley Blind:mun bay
Zbigniew Boniek:juv rom
Jorginho (1964)/jorginho:bay lev
Omar Sívori/enrique omar sivori/enrique sivori:juv nap
Ibrahima Konaté:rma liv
Ramón Díaz/ramon angel diaz:asm int nap
Youri Tielemans:asm mun
Maarten Stekelenburg/stekelenburg:asm rom
Santiago Bernabéu/santiago bernabeu yeste:rma atm
Denis Law:mun mci
Julen Lopetegui/julen lopetegui argote/lopetegui:rma fcb
Andrew Robertson/andy robertson/andrew henry robertson:liv tot
Ignazio Abate:mil nap
Iago Aspas/iago aspas juncal:liv sev
Osvaldo Ardiles/osvaldo cesar ardiles/oswaldo ardiles:psg tot
Daniele Massaro:mil rom
Nigel de Jong:mci mil
Hernanes:juv int
Norberto Murara Neto/neto/neto murara:fcb ars juv
Gunnar Nordahl:mil rom
Julio Salinas/julio salinas fernandez:fcb atm
Denzel Dumfries:rma int
Álvaro Odriozola/alvaro odriozola arzalluz:rma bay
Emre Belözoğlu/emre:atm int
Adrian Mutu:che juv int
Salvatore Sirigu:psg nap sev
Mario Pašalić:asm che mil
Philippe Senderos/philippe sylvain senderos:ars mil
David Seaman/david andrew seaman:mci ars
Siniša Mihajlović/mihajlovic:int rom
Ronald Araújo:fcb liv
Torsten Frings/torsten klaus frings:bay bvb
Ivan Strinić:mil nap
Alcides Ghiggia/alcides edgardo ghiggia:mil rom
Davide Astori:mil rom
Steven Pienaar/principito:tot bvb
Abou Diaby/vassiriki abou diaby:om ars
Luis Suárez (1935)/luis suarez/luis suarez miramontes/luisito suarez:fcb int
Karim Adeyemi/karim david adeyemi:fcb bvb
Raymond Domenech:psg ol
Simone Pepe:juv rom
Nahuel Molina/nahuel molina lucero:atm rom
Francesco Toldo:mil int
Cristian Romero/cuti romero/cristian gabriel romero:atm tot juv
Mauricio Isla/huaso:om juv
Juan Alberto Schiaffino/juan schiaffino:mil rom
Asmir Begović:che mil
Basile Boli/basile boli gnoyere:om asm
Bruno Guimarães/bruno g:ol ars
Gerónimo Rulli:om mci
Brian Laudrup:che mil bay
Simone Perrotta:juv rom
Marco Amelia:che mil
Abedi Pelé/abedi ayew/abedi ayew pele:om ol lil
Marc Guéhi:mci che
Cedric Soares/cedric:ars int
Hasan Salihamidžić/brazzo/hasan salihamidjitch:juv bay
Marek Jankulovski:mil nap
Matt Busby/alexander matthew busby:mci liv
Federico Balzaretti:juv rom
Diego López/diego lopez rodriguez:rma mil sev
Willy Caballero/wilfredo caballero:mci che
Mykhaylo Mudryk/mykhailo mudryk/mijailo mudryk/mychajlo mudryk/mykhailo petrovych mudryk:che tot
Gonçalo Ramos/goncalo matias ramos:psg mil
José Altafini/jose joao altafini/mazzola:juv mil nap
Alessio Romagnoli:mil rom
Moacir Rodrigues Santos:atm sev
Alejandro Garnacho/alejandro garnacho ferreyra/garnacho:mun che
Juan Bernat/juan bernat velasco:psg bay
Andreas Isaksson/jan andreas isaksson:mci juv
Fabricio Coloccini/fabricio tomas coloccini:atm mil
Juliano Belletti/belletti/juliano haus belletti:fcb che
Omar Marmoush:mci tot
Mario Yepes:psg mil
Marco Tardelli:juv int
Cristian Rodríguez:psg atm
Alessandro Altobelli:juv int
Wilfried Zaha:ol mun
Mathew Ryan/mathew david ryan:ars len rom
Ricardo Zamora/ricardo zamora martinez:rma fcb
Jimmy Greaves/james greaves/james peter greaves:che tot mil
John Charles:juv rom
Pedro Porro:mci tot
Antonio Adán/antonio adan garrido:rma atm
Alejandro Grimaldo/alex grimaldo:atm lev
Riccardo Calafiori:ars rom
Harald Schumacher/toni schumacher/harald anton schumacher/toni schuhmacher:bay bvb
Anthony Réveillère:ol nap
Martin Petrov/martin petrow:atm mci
Albert Riera/albert riera ortega:mci liv
Martín Montoya/martin montoya torralbo:fcb int
Jean Tigana/amadou jean tigana/jean amadou tigana:om ol
Javi García/francisco javier garcia/javier garcia:rma mci
Nicolás González/el chori/nico/nico gonzalez/nicolas gozalez/nicolas ivan gonzalez:atm juv
Martin Dúbravka:mun tot
Morgan Rogers/morgan elliot rogers:mci che
Michael Rummenigge:bay bvb
Alen Halilović:fcb mil
Alex Manninger/alexander manninger:ars liv juv
Geremi Njitap/geremi:rma che
Jordi Cruijff/jordi cruyff/cruyff/johan jordi cruijff/johan jordi cruyff:fcb mun
Scott Carson/scott paul carson:mci liv
Pat Jennings:ars tot
Nicolas Nkoulou:om ol asm
Héctor Scarone:fcb int
Ray Clemence/raymond neal clemence:liv tot
Sandro Tonali/sandro crivellari tonali:tot mil
Diego Llorente:rma rom
Mario Lemina:om juv
Lee Kang-in/kang in lee/kangin lee/lee gang in/lee kangin:psg atm
Andrés Palop/andres palop cervera:sev lev
Dario Šimić:asm mil int
Santiago Arias/santiago arias naranjo:atm lev
Jeison Murillo:fcb int
Douglas Luiz:mci juv
Urby Emanuelson:mil rom
Dino Baggio:juv int
Franco Causio:juv int
Joshua Zirkzee/joshua orobosa zirkzee:mun bay
Diego Laxalt/diego sebastian laxalt:mil int
Álvaro Fernández/alvaro fernandez carreras/alvaro carreras:rma mun
Vito Mannone:asm ars lil
Glenn Hoddle:asm che tot
Graeme Souness/graeme james souness:liv tot
Tom Starke/tom peter starke:bay lev
Pape Gueye/pape alassane gueye:om sev
Noah Okafor:mil nap
Jean-Clair Todibo:fcb len
Youssouf Fofana:asm mil sev
Curtis Jones/curtis julian jones:liv int
Felix Nmecha/felix kalu nmecha:mci bvb
Bertrand Traoré/bertrand isidore traore:ol che
Danny Drinkwater/daniel drinkwater/daniel noel drinkwater:mun che
Serhou Guirassy/serhou yadaly guirassy:bvb lil
Cengiz Ünder:om rom
Aliou Cissé:psg lil
Carlos Gamarra/gamarra:atm int
Cosmin Contra/cosmin marius contra:atm mil
Iván Helguera:rma rom
Rolando Jorge Pires da Fonseca/rolando:om int nap
Gabriel Paletta/gabriel alejandro paletta:liv mil
Thomas Berthold:bay rom
Amauri:juv nap
David Pizarro:mci int rom
Lukáš Hrádecký/hradecky lukas:asm lev
Cristian Ansaldi/cristian daniel ansaldi:atm int
Nico González/nicolas gonzalez iglesias:fcb mci
Fraizer Campbell/fraizer lee campbell:mun tot
Michael Rensing:bay lev
Vanja Milinković-Savić:mun nap
Zoltán Czibor:fcb rom
Armand Traoré/armand mouhamed traore:ars juv
Tom Huddlestone/thomas andrew/thomas andrew huddlestone:mun tot
Andrei Kanchelskis/andrej kancelskis/andrei kantchelskis:mun mci
Kurt Hamrin/kurt roland hamrin:juv mil nap
Fulvio Collovati:mil int rom
Daniel Bertoni/ricardo daniel bertoni:nap sev
Tarcisio Burgnich:juv int nap
Strahinja Pavlović:asm mil
Juan Eduardo Esnáider/juan esnaider:rma atm juv
Samuel Osei Kuffour/samuel kuffour:bay rom
Milos Kerkez:liv mil
Ethan Nwaneri/ethan chidiebere nwaneri:om ars bvb
Víctor Muñoz/victor munoz villanueva:rma liv
Ayyoub Bouaddi:mci lil
Patrik Berger:liv bvb
Jason Denayer/jason gregory denayer:ol mci
Roberto De Zerbi/de zerbi/dezerbi/rdz:mil nap
Axel Tuanzebe:mun nap
Steve Sidwell/steven sidwell/steven james sidwell:che ars
Nicolò Zaniolo/niccolo zaniolo:int rom
Amine Gouiri/amine ferid gouiri:om ol
Sergio Gómez/sergio gomez martin:mci bvb
Robert Jarni:rma juv
Mauricio Pellegrino:fcb liv
Bernard Lama:psg lil len
Pietro Vierchowod:juv mil rom
Viv Anderson:mun ars
Nicolás Gaitán/nisola gaitani/nico gaitan:atm lil
Giovanni Ferrari:juv int
Christophe Jallet:psg ol
Bouna Sarr/bouna junior sarr:om bay
Pietro Anastasi:juv int
Felice Borel/borel ii/felice placido borel:juv nap
Renato Veiga:che juv
Luis Alberto/luis alberto romero:liv sev
Jesper Grønkjær:atm che
Fabrizio Ravanelli:om juv
Terry Venables/el tel/p b yuill/terence frederick venables:che tot
Albert Ferrer/albert ferrer llopis:fcb che
Chancel Mbemba/chancel mbemba mangulu/chancel/chancel mangulu mbemba/demi dieu/justice de dieu:om lil
Felipe Caicedo/felipe caicedo boom:mci int
Manuel Amoros:om ol asm
Sunday Oliseh/sunday ogochukwu oliseh:juv bvb
Roberto Boninsegna:juv int
Loïs Openda/ikoma lois openda:ol juv len
Karl-Heinz Schnellinger:mil rom
Ciprian Tătărușanu/anton ciprian tatarusanu:ol mil
Pierre Kalulu/pierre kalulu kyatengwa:juv mil
Liam Delap/liam rory delap:mci che
Pape Matar Sarr/pape sarr:tot juv
Roméo Lavia:mci che
Christophe Galtier:om lil
Allan Saint-Maximin:asm len
Seko Fofana/seko mohamed fofana/sekou fofana:mci len
Clément Grenier:ol rom
Tosin Adarabioyo:mci che tot
Nemanja Radonjić:om rom
Matt Turner/matthew charles turner:ol ars
Valeri Bojinov/valeri bozinov/waleri boschinow/valeri bozhinov:mci juv
Patrik Andersson:fcb bay
Jacek Bąk:ol len
Reto Ziegler/reto pirmin ziegler:tot juv
Peter Beardsley:mun mci liv
Emiliano Insúa:atm liv
Sergej Barbarez:bvb lev
Lorenzo Buffon:mil int
Luigi Allemandi:juv int rom
Djed Spence:tot int
Kamil Grabara/kamil mieczyslaw grabara:liv juv
Matěj Kovář:mun lev
Nicola Zalewski:int rom
Iliman Ndiaye:om mci
Valentín Barco/colo barco:che sev
Mamadou Sarr:ol che
Maghnes Akliouche:psg asm
Marc Guiu/marc guiu paz:fcb che
Angelo Di Livio:juv rom
Manolo Gabbiadini:juv nap
Andrea Poli:mil int
Freddy Rincón:rma nap
Marcelo Gallardo/marcelo daniel gallardo:psg asm
Charles Itandje/charles hubert itandje:liv len
David Platt/david andrew platt:ars juv
Alfonso Pérez/alfonso perez munoz/alfonso:om rma fcb
Quinton Fortune:atm mun
Ray Wilkins/raymond colin wilkins:psg mun che mil
Matías Almeyda/matias jesus almeyda:int sev
Khéphren Thuram-Ulien/khephren thuram:asm juv
Andrey Santos:mun che
Diego Moreira:ol che mil
Chuba Akpom/chuba amechi akpom:ars lil
Oréstis Karnézis/orestis spyridon karnezis:lil nap
Sabri Lamouchi:om asm int
Benjamin Stambouli:psg tot
Lee Young-pyo/lee yong pyo:tot bvb
Francisco Mérida Pérez/fran merida:atm ars
Paolo De Ceglie:om juv
Matteo Ferrari:int rom
Alain Boghossian/alain regis boghossian/boghossian:om nap
Rafael Martín Vázquez/martin vazquez:om rma
Giovanni Galli:mil nap
Aldo Serena:juv mil int
Mitchell Weiser/mitchell elijah weiser:bay lev
Hannibal Mejbri:mun sev
Manuel Friedrich:bvb lev
Philipp Degen:liv bvb
Luis del Sol:rma juv rom
Emil Audero/emil audero mulyadi:juv int
Gerson/gerson santos putin:om rom
Rey Manaj:fcb int
Odsonne Édouard:psg len
Herbert Prohaska:int rom
Steven Caulker/steven roy caulker:liv tot
Tal Ben Haim:mci che
Danny Murphy/daniel ben murphy:liv tot
Gilberto:tot int
Cristiano Zanetti:juv int rom
César Sánchez/cesar sanchez dominguez/cesar:rma tot
Iván de la Peña/lopelat:om fcb
Florin Răducioiu/florin valeriu raducioiu:asm mil
Claudio Reyna:mci lev
Eusebio Sacristán/eusebio sacristan mena/pepu:fcb atm
Yuri Berchiche/yuri berchiche izeta:psg tot
Guglielmo Vicario:tot juv
Amarildo Tavares da Silveira/amarildo:mil rom
Dirceu/jose dirceu guimaraes/dirceu jose guimaraes/jose guimaraes dirceu:atm nap
Amedeo Amadei:int nap rom
Nicola Berti:tot int
Mauro Bellugi:int nap
Pierino Prati:mil rom
Aymen Abdennour:om asm
Eike Immel/eike heinrich immel:mci bvb
Jesús María Pereda/jesus pereda:rma fcb sev
Neal Maupay:om sev
Carlos Baleba:mun lil
Vladimir Jugović:asm atm juv int
Rabiu Afolabi:asm nap
Sandro Salvadore/alessandro salvadore:juv mil
Mattia Caldara:juv mil
Emiliano Viviano:ars int
Nick Barmby:liv tot
Cristiano Marques Gomes/cris/cristiano marques gomez:ol lev
Nicola Legrottaglie/legrottaglie/nicola le grottaglie:juv mil
Santiago Ezquerro/santi ezquerro:fcb atm
Leandro Cufré/cufre/leandro damian cufre:asm rom
Patrick Müller/patrick mueller:ol asm juv
Efraín Juárez:rma fcb
Marco Motta:juv rom
Josep Samitier/jose samitier/josep samitier vilalta/pepe samitier/samitier:rma fcb
Florent Sinama-Pongolle/florent sinamapongolle/sinama pongolle:atm liv
José Chamot/jose antonio chamot:atm mil
Fodé Ballo-Touré:asm mil lil
Igor Dobrovolski/igor dobrovolskij/igor iwanowitsch dobrowolski/igor dobrovolsky/igor ivanovich dobrovolski/igor ivanovich dobrovolsky:om atm
Guy Demel/guy roland demel:ars bvb
Matías Kranevitter/claudio matias kranevitter:atm sev
Bernard Genghini/bernard francis genghini:om asm
Søren Lerby:asm bay
Francisco Buyo/francisco buyo sanchez/paco buyo:rma sev
Giuseppe Giannini:nap rom
Alberto Botía/eleni:fcb sev
Luis Milla/luis milla aspas:rma fcb
Angelo Domenghini:int rom
Lucas Silva Borges/lucas silva:om rma
Sávio Moreira de Oliveira/savinho/savio:mci tot
Andrea Bertolacci:mil rom
Benjamin Moukandjo/benjamin moukandjo bile:asm len
Pablo García/pablo gabriel garcia:rma mil
Andrea Dossena:liv nap
Ümit Davala/uemit davala:mil int
Marco Donadel:mil nap
Salif Diao/salif alassane diao:asm liv
Liam Brady:ars juv int
Richard Wright/richard ian wright:mci ars
Michaël Cuisance/mickael cuisance:om bay len
Mick McCarthy/michael joseph mccarthy:ol mci
Didier Six/dundar siz:om len
Billy Meredith/william henry meredith/william meredith:mun mci
Tony Cascarino:om che
Antonio Mirante:juv mil rom
Saud Abdulhamid:len rom
Reinier/reinier jesus carvalho:rma bvb
Romeo Benetti/benetti ii:juv mil rom
Jair da Costa/jair:int rom
Tommaso Rocchi:juv int
Yvon Le Roux:psg om asm
Koni De Winter:juv mil
Ethan Mbappé/ethan mbappe lottin:psg lil
Sergi Gómez:fcb sev
Vivian John Woodward/vivian woodward:che tot
Pierluigi Gollini:tot nap rom
George Graham:mun che ars
Nacer Barazite:asm ars
Niall Quinn/niall john quinn:mci ars
Jesper Blomqvist:mun mil
Joe Jordan/joseph jordan:mun mil
Benoît Pedretti:om ol lil
José Manuel Jurado:rma atm
Carl Medjani:asm liv
Stefano Tacconi:juv int
Marco Andreolli/marco giancarlo andreolli:int rom sev
Danijel Ljuboja:psg len
Gerard López Segú/gerard lopez/gerard lopez segurra/lopez gerard:asm fcb
Héctor Rial:om rma
Ilie Dumitrescu:tot sev
Rubén Sosa/ruben sosa ardaiz:int bvb
John Sivebæk/sivebaek:asm mun
Alex Teixeira/alex teixeira santos:liv int
Larbi Benbarek/larby ben barek/larbi ben barek/larbi ben mbark:om atm
Renato Ibarra:rma fcb
Pablo Marí/pablo mari villar:mci ars
Pietro Ferraris/pietro ferraris ii:int nap
Pietro Serantoni:juv int rom
Gabriel Vasconcelos Ferreira/gabriel:mil nap
Arthur Vermeeren/arthur denis vermeeren:om atm
Ayden Heaven:mun ars
Marcus Bettinelli:mci che
Ivo Grbić:atm lil
Henri Bedimo/henri bedimo nsame:om ol len
David Ngog:psg liv
Paul Konchesky/paul martyn konchesky:liv tot
Olivier Kapo:asm juv
Marc Crosas/marc crosas luque:ol fcb
Milenko Ačimovič/mile acimovic:tot lil
Jim Leighton/james leighton:mun ars
Valère Germain:om asm
Rod Fanni/rod dodji fanni/rod fanny:om len
Ciriaco Sforza:int bay
Alex Stepney/alexander cyril stepney:mun che
Andrea Petagna:mil nap
Morgan Amalfitano:om lil
Leonardo Balerdi/leo balerdi/leonardo balerdi rosa:om bvb rom
Nevio Scala:mil int rom
Laurie Cunningham/laurence paul cunningham:om rma mun
Ray Kennedy/raymond kennedy:ars liv
Ugo Locatelli:juv int
Luca Pellegrini:juv rom
Wilson Oruma:om len
Daniele Padelli:liv int
Frank Stapleton/francis anthony stapleton/francis stapleton:mun ars
Joey Jones/joseph patrick jones:che liv
Abdoulay Konko:juv sev
Stuart Taylor/stuart james taylor:mci ars
Nicolas Douchez/nicolas pascal douchez:psg len
Øyvind Leonhardsen:liv tot
Pierre Womé/pierre nlend wome:int rom
Manu del Moral/manuel del moral:atm sev
Bernardo Corradi:mci int
Yassine Benzia:ol lil
Bruno Uvini/bruno uvini bortolanca:tot nap
Ezekiel Fryers/zeki fryers:mun tot
Samed Yesil/samet yesil:liv lev
Franco Selvaggi:int rom
Jonas Thern:nap rom
Fernando De Napoli:mil nap
Brian Kidd:mun mci ars
Ivan Cavaleiro:asm lil
Aristide Guarneri/aristide guarnieri:int nap
Issa Kaboré:om mci
Tommy Docherty/thomas henderson docherty:che ars
Yan Couto/yan bueno couto:mci bvb
Miguel Gutiérrez/miguel gutierrez ortega:rma nap lev
Harald Nielsen:int nap
Lucas Chevalier/lucas eugene chevalier:psg lil
Joaquín Peiró:atm int rom
Yvon Douis:asm lil
Michael Tarnat:mci bay
Ezequiel Ponce/ezequiel ponce martinez:lil rom
Julio Alberto Moreno/julio alberto:fcb atm
Dejan Petković:rma sev
Jérémie Boga:che juv
Olivier Ntcham/jules olivier ntcham/olivier jules ntcham:om mci
Gaï Assulin/assulin/gai assouline/gai yigaal assulin:fcb mci
Houssine Kharja:int rom
Luciano Galletti/luciano martin galletti:atm nap
Matteo Brighi:juv rom
Vedran Runje/runje:om len
Ousmane Dabo:asm mci int
Fabián Carini/hector carini:juv int
Márton Fülöp:mci tot
Antonio Valentín Angelillo/antonio angelillo:mil int rom
Alemão:atm nap
Edgar Ié/edgar miguel ie/edgar miguel le:fcb lil
Ishak Belfodil/isaak belfodil:ol int
Carlo Ceresoli:juv int
Ramón Grosso/ramon moreno grosso:rma atm
Giuliano Sarti:juv int
Nigel Clough/nigel howard clough:mci liv
Benjamin Lecomte/benjamin pascal lecomte:asm atm
Rubén Olivera:atm juv
Nelson Vivas/nelson claudio vivas:ars int
Djimi Traoré:om asm liv len
István Nyers/nyers i:fcb int rom
Francisco Gallego/gallego:fcb sev
Frode Grodås:che tot
Faiq Bolkiah/faiq jefri bolkiah:che ars
Óscar Rodríguez Arnaiz/oscar:rma sev
Max Tonetto:mil rom
Adolfo Valencia/el tren:atm bay
Joseph-Désiré Job/joseph desiree job:ol len
Ricardo Faty/ricardo william faty:rom lev
Simone Verdi:mil nap
Ricardo López/ricardo/ricardo lopez felipe:atm mun
Lucien Muller/lucien muller schmidt:rma fcb
Igor Chalimov/igor shalimov/igor salimov/igor mihailovich shalimov/igor mikhaylovich shalimov:int nap
Pietro Arcari:mil nap
Francesco Antonioli/francesco stefano antonioli:mil rom
Sebastiano Nela:nap rom
Valentín Carboni:om int
Lluís Carreras Ferrer/luis carreras/lluis carreras:fcb atm
Daniel Xuereb/xuereb:psg om ol len
Pol Lirola:om juv
Frédéric Veseli/freddie veseli/frederic shtjefan veseli:mun mci
Carlos Vinícius:asm tot nap
Guglielmo Stendardo:juv nap
Miguel Reina/miguel reina santos:fcb atm
Lamine Diatta:om ol
Andrea Carnevale/andrea alessandro carnevale:nap rom
Tony Sylva/tony mario sylva:asm lil
Aldo Maldera:mil rom
Sammy McIlroy/samuel baxter mcilroy:mun mci
Martín Ventolrá/marti ventolra:fcb sev
Nolan Roux:lil len
Konrad de la Fuente:om fcb
Heiko Herrlich:bvb lev
Mirko Votava/miroslav votava:atm bvb
Salva Ballesta/salvador ballesta/salvador ballesta vialcho/salvador salva:atm sev
Renato Olmi:juv int
Fulvio Bernardini:int rom
Mario Gila/mario gila fuentes:rma mil
Bryan Zaragoza:bay rom
Omari Hutchinson:che mil
Marcel Tisserand/jany emile:asm len
Adama Traoré/adama noss traore/adama n traore/adama traore ii:asm lil
William Ayache:psg om
Djamel Belmadi:psg om mci
Geovanni/geovanni deiberson mauricio:fcb mci
Jim Brown/james brown:mun tot
Dave Beasant:che tot
Edgar Salli:asm len
Juan Bautista Agüero:rma sev
Frédéric Piquionne/frederic michel piquionne/piquionne:ol asm
Brice Dja Djédjé/brice djadjedje:om len
Clément Chantôme/clement chamtome:psg len
Angelo Sormani/angelo benedicto sormani:mil nap rom
Sandro Puppo:int rom
Franck Sauzée/frank sauzee:om asm
Salvatore Bagni/bunuelo:int nap
Niclas Jensen:mci bvb
Francesco Moriero:int nap rom
Júlio César da Silva/julio cesar:juv bvb
Mark Hateley/mark wayne hateley:asm mil
Pietro Paolo Virdis/paolo virdis/pietro virdis:juv mil
Fabio Cudicini:mil rom
Luigi De Agostini:juv int
Marcos Alonso Peña:fcb atm
Mika Biereth/mika miles biereth:asm ars
Delfí Geli:fcb atm
Aarón Anselmino:che bvb
Luciano Spinosi/spinosi ii:juv mil rom
Dro Fernández/pedro fernandez sarmiento/dro:psg fcb
Ibrahim Amadou:lil sev
Zé Elias:int lev
Giorgio Ghezzi:mil int
Caio Henrique/caio:asm atm
Hervé Koffi/koffi kouakou/kouakou herve koffi/herve kouakou koffi/kouakou koffi:lil len
Stephy Mavididi/stephy alvaro mavididi:ars juv
Éric Di Meco:om asm
Antonio Chimenti:juv rom
Michele Di Gregorio:juv int
Patrice Loko:psg ol
Steve Marlet:om ol
Moussa Maazou/ouwo moussa maazou:asm len
Cyril Domoraud:om asm mil int
Markus Feulner:bay bvb
Juan Marrero Pérez:rma fcb
Evaristo de Macedo/evaristo macedo:rma fcb
Walter Junghans:bay lev
Jean Djorkaeff:psg om ol
Mounir Obbadi:psg asm lil
Ottavio Bianchi:mil nap
Lionello Manfredonia:juv rom
Pierre Issa:om che
Giuseppe Galderisi:juv mil
François Omam-Biyik:om len
Ronny Rosenthal/rocket ronny/roni rozental/ronnie rosenthal:liv tot
Aldo Donati:int rom
Miquel Soler:rma fcb atm sev
Gino Pivatelli:mil nap
Eulogio Martínez/eulogio martinez ramiro/eulogio ramiro martinez:fcb atm
Massimo Carrera:juv nap
Bruno Mora:juv mil
Tyler Morton:ol liv
Alejo Véliz:tot sev
Derek Kevan/derek tennyson kevan:mci che
Egisto Pandolfini:int rom
Paolo Barison:mil nap rom
Mouhamadou Dabo:ol sev
Riccardo Carapellese:juv mil
Youssouf Koné:ol lil
Florent Balmont:ol lil
Sylvain N'Diaye/sylvain n diaye:om asm lil
Ramón Heredia:psg atm
Marcel Artelesa:om asm
Grégory Sertic:om len
Michele Pazienza:juv nap
Agostino Di Bartolomei:mil rom
Laurent Bonnart/laurent noel bonnart:om asm lil
Manuele Blasi:juv nap rom
Juan Velasco/juan velasco damas:atm sev
Blaž Slišković:om len
Roberto Tricella:juv int
Mickaël Madar/michael madar:psg asm
Steve McMahon:mci liv
Clive Allen/clive darren allen:mci che ars tot
Lucas Bernardi/lucas ademar bernardi:om asm
Paul Parker/paul andrew parker:mun che
John Bostock/john joseph bostock:tot len
Julien Duranville:ol bvb
Enrique Mateos/enrique mateos mancebo:rma sev
Jean-François Domergue:om ol lil
Guillaume Bieganski:lil len
Jean-François Larios:ol atm
Mark Robins/mark gordon robins:mun mci
Michael Robinson/m j robinson/m robinson/michael j robinson/michael john robinson/robinson michael john:mci liv
Rafael Lesmes:rma atm
Toni Jiménez/antonio jimenez sistachs:fcb atm
Sebastián Losada:rma atm sev
Alain Couriol:psg asm
Marc Valiente:fcb sev
Leandro Remondini:mil nap
Sergio Gori/bobo gori:juv int
Giampaolo Menichelli:juv rom
Paul Dickov:mci ars
Willem Geubbels:ol asm
Ahmed Kantari:psg len
Wallace Oliveira dos Santos:che int
Bernd Dreher:bay lev
Juan Carlos Unzué:fcb sev
Antonio Núñez/antonio nunez tena:rma liv
Reynald Pedros:om ol nap
Erland Johnsen:che bay
Tommy Lawton/thomas lawton:che ars
Gil Rui Barros/rui barros:om asm juv
Guy Lacombe:lil len
David Rocastle/david carlyle rocastle:mci che ars
Bernard Chiarelli:lil len
Esteban/esteban suarez/esteban andres suarez:atm sev
CJ Egan-Riley:om mci
David Fairclough:mci liv
Gérard Soler:asm lil
Younousse Sankharé:psg lil
Gianluca Caprari:int rom
Roberto Colombo:mil nap
Stéphane Bruey:ol asm
Neil Sullivan:che tot
Juan Martín Mujica/juan mujica:lil len
Eddie McGoldrick:mci ars
Rolland Courbis:om asm
Ilija Pantelić/ilja pantelic:psg om
Massimo Taibi:mun mil
Sergio Bernardo Almirón/sergio almiron:asm juv
Hamed Junior Traoré:om nap
Kizito Musampa/kiki musampa:atm mci
Mario David:mil rom
Eugenio Corini:juv nap
Franck Jurietti:om ol asm
Allan Nielsen:tot bay
Javi Moreno:atm mil
Nestor Combin:ol juv mil
Nando Muñoz/nando/fernando munoz:rma fcb sev
Kévin Malcuit:asm lil nap
Mal Donaghy/malachy martin donaghy:mun che
Alberto Bigon/albertino bigon:mil nap
Mame Baba Thiam/mame thiam:juv int
Gordon Durie/gordon scott durie:che tot
Gilles Grimandi/gilles grimaldi:asm ars
Dimas Teixeira/dimas:om juv
Bobby Smith:che tot
Luca Fusi/luca danilo fusi:juv nap
David Johnson/david edward johnson:mci liv
Michael Brown/michael robert brown:mci tot
John Hollins/john william hollins:che ars
Laurent Fournier:psg om ol
Jaime Lazcano/jaime lazcano escola:rma atm
Jimmy Rimmer/james rimmer/john james rimmer/john rimmer:mun ars
Shaun Goater:mun mci
Albert Guðmundsson/albert sigurdur gudmundsson:ars mil
Jordan Ikoko:psg len
Luigi Sartor:juv int rom
Zinédine Machach:om nap
Pier Luigi Pizzaballa/pierluigi pizzaballa:mil rom
Enrico Rivolta:mil int nap
Júlio César Santos Correa/julio cesar:rma mil
Eduardo Costa:om asm
Spartaco Landini:int nap
William Vainqueur/william jacques vainqueur:om asm rom
Luigi Simoni/gigi simoni:juv nap
Carlo Galli/gian carlo galli/giancarlo galli:mil rom
Piero Pastore/pietro pastore/pietro mario pastore:juv mil rom
Saul Malatrasi:mil int rom
Antonio López Habas:atm sev
Víctor Benítez/victor benitez morales:mil int rom
Enzo Robotti:juv rom
Salvatore Aronica:juv nap
Jean Lucas Oliveira:ol asm
Jérémy Clément:psg ol
Graham Rix/graham cyril rix:che ars
Borja López/borja lopez menendez:asm fcb
Dino Da Costa:juv rom
Antonio Vojak/antonio vogliani/vojak i:juv nap
Arthur Zagré:psg asm
Giulio Donati:int lev
Pablo Alfaro/pablo alfaro armengot:fcb atm sev
Isaac Lihadji:om lil
Maurizio Ganz:mil int
Richard Dutruel/richard philippe dutruel:psg fcb
Federico Magallanes:rma sev
Justo Tejada:rma fcb
Ruben Buriani:mil nap rom
Kevin Stewart:liv tot
Bruno Garzena:juv nap
David Herd/david george herd:mun ars
Fran González:rma sev
Mathieu Gorgelin:ol len
John Metgod/johannes metgod:rma tot
Jules Bocandé/jules francois bocande/lenfant de ziguinchor:psg len
Jean-Eudes Maurice:psg len
Jacques Grimonpon:ol lil
Luigi Cevenini/cevenini iii:juv mil int
Daniel Leclercq:om len
Juan Carlos/juan carlos rodriguez:fcb atm
Pascal Olmeta:om ol
Ángel Arocha/angel arocha guillen:fcb atm
Terry Phelan:mci che
Allenby Chilton:mun liv
Michael Thomas/michael l thomas/michael lauriston thomas:ars liv
Toifilou Maoulida/maoulida:om asm len
Viktor Klonaridis/victor klonaridis/viktoras klonaridis/dorian victor klonaridis:lil len
Luis Marín Sabater:rma atm
Rudy Riou:om len
Leandro Rinaudo:juv nap
Luís Vinício:int nap
Marcel Domingo:om atm
André Guy:ol lil
Renato Civelli:om lil
Tyrone Mears/tyrone robert mears:om mci
Rodrigo Fabri:rma atm
Fabrice Abriel:psg om
Julien Rodriguez:om asm
Johnny Carey/john joseph carey:mun mci liv
Nicola Pozzi:mil nap
Rui Fonte:ars lil
Bruno Pesaola:nap rom
Neil Ruddock/neil razor ruddock:liv tot
Arcadio Venturi:int rom
Paul Walsh:mci liv tot
François Brisson:psg om ol lil len
Max Woosnam/maxwell woosnam:mci che
Yaw Yeboah:mci lil
Pruden/pruden sanchez:rma atm
Gipo Viani/giuseppe viani/giuseppe ferruccio viani:juv int
Christian Perez:psg asm lil
Rino Ferrario:juv int
Rémy Descamps:psg ol
Canário:rma sev
Gilles Rousset:om ol
Manuel Anatol/manuel anatol aristegi:rma atm
Thierry Laurey:psg om
Ottavio Bugatti:int nap
Grégory Vignal:liv len
Christopher Wreh:asm ars
Romain Faivre/romain jordan faivre:ol asm
Christian Nerlinger:bay bvb
Enrique de Lucas Martínez/enrique de lucas:psg che
Frank Swift/frank victor swift:mci liv
Marco Branca:int rom
Carlo Carcano:int nap
José García Calvo:rma atm
Marcial Pina:fcb atm
Juan Antonio Ipiña:rma atm
Francesco Romano:mil nap
Ignace Kowalczyk:om len
Abdulay Juma Bah/juma bah:mci len
Mohammed Ali Amar/nayim:fcb tot
Alberto Orlando:nap rom
Lazare Gianessi:asm len
Jovan Kirovski:mun bvb
Mark Kennedy/mark john kennedy:mci liv
Franck Dumas/frank dumas:om asm len
Sandy Turnbull/alexander turnbull:mun mci
Jordi López:rma sev
Xercès Louis:ol len
Michele Padovano:juv nap
Judilson Mamadu Tuncará Gomes/pele:asm mil
Pierino Fanna/pietro fanna:juv int
Éric Roy:om ol
Quique Estebaranz:fcb sev
André Luiz Moreira:psg om
Jovan Stanković:om atm
John Scales:liv tot
Kouadio-Yves Dabila:asm lil
Guido Gratton:int nap
Juan Artola:rma sev
Alex Nyarko/alexander nyarko:psg asm len
Paco Llorente/francisco llorente gento:rma atm
Patxi Ferreira/francisco ferreira colmenero:atm sev
Tallo Gadji/junior tallo/tallo:lil rom
Lámbros Choútos/lampros choutos/choutos lampros:int rom
Carlos Antonio Muñoz Cobo/carlos munoz cobo:fcb atm
Jürgen Röber/hans jurgen rober:bay lev
Gary Kagelmacher/kagelmacher gary:asm rma
Erik Meijer/meijer:liv lev
Ronan Le Crom:psg len
Matteo Contini:mil nap
Alberto Rivera Pizarro/alberto rivera:om rma
Ben Thatcher:mci tot
Jean Onana:om lil len
Sergio Porrini:juv mil
Bruno Nicolè:juv rom
Renato Cappellini:int rom
Jean-Luc Sassus:psg ol
Martín Satriano:ol int len
Robinio Vaz:om rom
Riza Lushta:juv nap
Pierre Flamion/pierre emile flamion:om ol
Laurent Robuschi/laurent robuschy:om asm
Nano:fcb atm
Massimo Mauro:juv nap
Dario Bonetti:juv mil rom
Luciano Chiarugi:mil nap
Jorge Alberto Mendonça/jorge mendonca:fcb atm
Hugo Leal:psg atm
Marco Ferrante:int nap
Étienne Sansonetti:om asm
Andrea Pazzagli:mil rom
Cristóbal Parralo/cristobal parralo aguilera:psg fcb
Thierry Ambrose:mci len
Mehdi Tahrat:lil len
Mohammed Gargo:bay bvb
Gaëtan Perrin:ol lil
Ronnie Ekelund/ronnie michael ekelund:fcb mci
Mirsad Hibić:atm sev
Andrés Guglielminpietro/andreas guglielminpietro/guglielminpietro/guly:mil int
Pedro Jaro/pedro luis jaro:rma atm
Jean-Pierre Tokoto/tokoto:psg om
Yasser Hussain/hussein yasser:mun mci
Peter Nicholas:che ars
Moussa Saïb:asm tot
Kaba Diawara:psg om ars
Pierre Lechantre:om asm lil len
Domenico Morfeo:mil int
Markus Münch:bay lev
Gaspar Rubio:rma atm
Ahmed Madouni/ahmed reda madouni:bvb lev
Renato Buso:juv nap
Athirson Mazzoli e Oliveira/athirson:juv lev
René Marsiglia:lil len
Martin Kree:bvb lev
Jimmy Ross/james daniel ross:mci liv
Marley Aké:om juv
Peter Barnes/peter simon barnes/simon engel:mun mci
Marco Grassi:ol asm
David Hellebuyck:psg ol
Yanko Daucik/daucik yanko/yanko daucik ciboch:rma atm
Guillaume Warmuz:om asm ars bvb len
Michele Serena:atm juv int
Cristian Zenoni/christian zenoni/cristiano zenoni:juv mil
Ayman Azhil:bvb lev
Ferdinando Coppola:mil nap rom
Rodrigo Defendi:tot rom
Devis Vásquez:mil rom
James Scanlon:mun ars
Jean-Marc Furlan:ol len
Zachary Athekame/zachary christopher athekame:ol mil
Sergio Battistini:mil int
Roger Magnusson:om juv
Gilberto Noletti:juv mil
Farès Bahlouli:ol asm lil
Flavio Emoli:juv nap
Jérôme Alonzo/jerome sebastien alonzo:psg om
Francesco Colonnese:int nap rom
Dave Halliday:mci ars
Jesús Landáburu:fcb atm
Pepín/jose machin/pepin machin:fcb rom
Eduardo Ricagni:juv mil
Pegguy Arphexad:om liv lil len
Lawrence Vigouroux/lawrence ian vigouroux:liv tot
Alan Brazil/alan bernard brazil:mun tot
Jean-Eudes Aholou:asm lil
Marc Gual/marc gual huguet/vagazo:fcb sev
Patrick Blondeau:om asm
Pablo Calandria/pablo ignacio calandria:om len
Joseph Dines/james dines/joseph frank dines/joseph james dines:ars liv
José Quirante:rma fcb
Les Allen/leslie william allen:che tot
Paolo Tramezzani:tot int
Rafael Batista Hernández/felo:rma sev
Emanuele Belardi:juv nap
Patrice Luzi:asm liv
Alberto Bertuccelli:juv rom
Jean-Paul Rostagni:psg asm
Benoît Cauet:psg om int
Enrico Canfari:juv mil
József Viola:juv int
Stéphane Porato/stephane patrick porato:om asm
Onésimo Sánchez/honesimo:fcb sev
Michal Papadopulos:ars lev
Samuele Dalla Bona:che mil nap
Alec Chamberlain:che liv
Oscar Damiani/giuseppe damiani:juv mil int nap
Amos Mariani:juv mil nap
Franco Bontadini:mil int
Giuseppe Peruchetti:juv int
Marco Baroni:nap rom
Baptiste Guillaume:lil len
Noham Kamara/noham fadjigui kamara:psg ol
Manuel Dos Santos/dos santos:om asm
Alan Hudson:che ars
Alain Moizan:ol asm
Fernand Goyvaerts:rma fcb
Lucien Cossou:ol asm
Steve Mokone/stephen mokone/stephen madi mokone:om fcb
Yeso Amalfi:om asm
Amos Cardarelli:int rom
Terry Cooke/terence john cooke:mun mci
Jean Baeza:ol asm
Stefano Desideri:int rom
Ricardo Serna Orozco/ricardo serna:fcb sev
Matt Moussilou:om lil
Ian Ure/john francombe ure:mun ars
Massimo Marazzina:int rom
Sebastián Ribas/sebastian rivas/sebastian ribas perotti:asm int
Charlie Williams/charles albert williams:mci ars tot
Herbert Burgess/herbert larry burgess:mun mci
Akim Zedadka:lil len
Albert Emon:om ol asm
Franck Passi:om asm
Henri Stambouli:om asm
Éric Assadourian:ol lil
Jean-François Hernández:om atm
Joaquim Agostinho da Silva/joaquim agostinho/agostinho:psg sev
John Gidman:mun mci
Naim Krieziu/naim kryeziu:nap rom
Dimítrios Eleftherópoulos/dimitris eleftheropoulos:mil rom
Geoff Strong:ars liv
Manuel Bueno Cabral/manolin bueno/manolin:rma sev
Max Vieri/massimiliano vieri:juv nap
Isaac Becerra/isaac becerra alguacil:rma fcb
Caio Ribeiro/caio ribeiro decoussau:int nap
Félix Correia:mci juv lil sev
Luis Olaso/luis olaso anabitarte:rma atm
Patrick Olsen/patrick haakon olsen:int len
Stewart Houston:mun che
Garth Crooks/garth anthony crooks:mun tot
Rohan Ricketts/rohan anthony ricketts:ars tot
Gianfranco Zigoni:juv rom
François M'Pelé:psg len
Edvin Murati/edwin murati:psg lil
Aldo Bet:mil int rom
Salvatore Fresi:juv int nap
Steinar Nilsen:mil nap
Aldo Cevenini/cevenini i:mil int
Luc Borrelli:psg ol
Simone Loria/loria:juv rom
Jimmy Brain/james brain:ars tot
Alfio Fontana:mil rom
Luciano Bodini/bodini:juv int
Angelo Carbone:mil nap
Giorgio Rossano:juv mil
Manuel Pazos/manuel pazos gonzalez:rma atm
Lamine Sakho:om len
Jorge González Díaz/yordi:atm sev
Wagneau Eloi:asm len
Emanuele Del Vecchio/emanuelle del vecchio/emmanuele del vecchio:mil nap
Pierrick Valdivia:ol len
Attila Filkor:mil int
Marco Sala:mil int
Jordy Gaspar:ol asm
Georges Hanke/jiri hanke/jiri hanke hiron:fcb len
Bruno Germain:psg om
Marcel Dib:om asm
Giovanni Fanello:mil nap
Luis Miguel Ramis:rma sev
Pierre Pleimelding:asm lil
Thomas Bradshaw/harry bradshaw/henry thomas bradshaw:liv tot
Alessandro Orlando:juv mil
Ambrogio Pelagalli:mil rom
Beniamino Di Giacomo:int nap
José Antonio Salguero García:rma sev
Jimmy Bannister/james bannister:mun mci
Moreno Ferrario:nap rom
Knut Reinhardt:bvb lev
José-Karl Pierre-Fanfan:psg asm len
Maurizio Iorio:int rom
Johnny Brooks:che tot
David Sommeil/david laurent sommeil:om mci
Tony Hateley/anthony hateley:che liv
Sylvain Monsoreau:ol asm
Umberto Malvano:juv mil
José Padrón/jose padron martin:fcb sev
Oumar Dieng:psg lil
Tommy Johnson:mci liv
Frank Buckley/franklin charles buckley/major frank buckley:mun mci
Afonso Moreira:ol lev
Renato Marin/renato bellucci marin:psg rom
Gastone Bean:mil nap
Senah Mango:om asm
Pietro Carmignani:juv nap
Marc-Aurèle Caillard:asm lil
Dominique Casagrande:psg sev
Franco Cordova:int rom
Mickey Thomas/michael reginald thomas:mun che
Amara Simba:psg asm lil
Stéphane Dumont:asm lil
James Debbah/james salinsa debbah:psg ol asm
David Faupala:mci len
William Prunier:om mun nap
Luis García Tevenet/luis tevenet:atm sev
Franck Gava:psg ol asm
Roberto Vieri:juv rom
Bobby Beale/robert beale/robert hughes beale:mun ars
Sam Raybould/samuel francis raybould:ars liv
Amato Ciciretti:nap rom
Pepillo II/jose garcia castro/pepillo:rma sev
Bruno Rodriguez:psg asm len
Gaëtan Huard:om len
Antonio Gómez Pérez:rma sev
Julián Ruete/julian ruete muniesa:rma atm
Jacky Novi/jacques novi:psg om
Giorgio Frezzolini:mil int
Giorgio Venturin:atm nap
Humberto Jorge Rosa/humberto rosa:juv nap
Joaquín Navarro Perona:rma fcb
Vincenzo Camilleri:che juv
Sergio Santarini:int rom
Benjamin Howard Baker:che liv
René Bihel:om lil
Jules Bigot:om lil
William Bianda:len rom
Juan Francisco Rodríguez Herrera/juanito rodriguez:atm sev
Fausto Pari:int nap
Dave Bacuzzi:mci ars
Sid Castle:che tot
José Luis Pérez-Paya:rma atm
Enzo Menegotti:mil rom
Luigi Ferrero:juv int
Giacomo Neri:juv int
Cyrille Pouget/cyril pouget:psg om
Nicolae Simatoc:fcb int
Vic Groves/victor george groves:ars tot
Bernard Pardo:psg om lil
Manuel Vidal/manuel vidal hermosa:fcb atm
Willie Young:ars tot
Nicolas Plestan:asm lil
Raffaele Ametrano:juv nap
Paul Stewart:mci liv tot
Stefano Torrisi:om atm
Stanis Idumbo/stanis idumbo muzambo:asm sev
Marcello Mihalich/marcello mihalic:juv int nap
Gianluca Festa:int rom
Dan Ekner:om atm
Giorgio Morini:mil int rom
Pedro González Martínez:atm sev
Jaguare de Besveconne Vasconcellos/jaguare:om fcb
Axel Tape/axel tape kobrissa:psg lev
Elia Legati:asm mil
Mathys Detourbet:asm mci
Sébastien Hamel:om asm len
Fabien Laurenti:om len
Luigi Brunella:juv rom
Carlo Buscaglia:juv nap
George Hunter/george charles hunter:mun che
Helge Bronée/helge christian bronee:juv rom
Jonathan Carril Regueiro/jonathan carril:fcb atm
Marco Ramos:asm len
Jean-Jacques N'Domba/jacques ndomba:om ol
Alberto Fontana:int nap
Aristide Coscia:juv int rom
Oliviero Vojak/oliver vojak/vojak ii:juv nap
Erik Kuld Jensen/erik jensen:om ol lil
John Harris/gentleman john:che tot
Germán Pacheco:atm mil
Fabrice Moreau:psg om
Albert Vannucci/albert vanucci:om asm
Alberto Piccinini:juv mil rom
Alexander Young/alex young:mci tot
Angelo Hugues:ol asm
Fernando Argila:fcb atm
Yoan Severin:ol juv
Thomas Ephestion:om len
Fabrice Poullain:psg asm
Sebastián Fleitas:rma sev
Helmut Winklhofer:bay lev
Keith Weller:che tot
Arturo Di Napoli:int nap
Alfredo Santaelena:atm sev
Phil Chisnall/john philip chisnall:mun liv
Pierre Dréossi:psg lil
Tom Miller/thomas miller:mun liv
Severino Lojodice/severino loiodice:juv rom
Giampiero Maini/gianpiero maini:mil rom
Ted MacDougall/edward john macdougall:mun liv
Bruno Mazza:mil int
Gabriel Moya/gabriel moya sanz:atm sev
Luciano Marangon:juv int nap rom
Alois Reinhardt:bay lev
Tommy Baldwin/thomas baldwin:mun che ars
Freddie Cox:ars tot
Ali Bouafia/mouche bouafia:om ol
Anselmo Robbiati:int nap
Félix Pérez Marcos/felix perez:rma atm
Leroy Abanda Mfomo:asm mil
Alexandre Licata:asm lil
Loïck Landre:psg len
Manuel Ruiz Sosa:atm sev
Graham Roberts:che tot
Wyn Davies/ronald wyn davies:mun mci
Massimo Agostini:mil nap rom
Jim Furnell/james furnell:ars liv
Fred Hopkin/frederick hopkin:mun liv tot
Domenico Penzo:juv nap rom
Jude Soonsup-Bell/jude jacob soonup:che tot
Pierluigi Orlandini:mil int
Cyril Rool:om asm len
Roger Boli/roger zokou boli:lil len
Erminio Favalli:juv int
Félix de los Heros:fcb sev
Lorenzo Bettini:int rom
Félix Lacuesta:ol asm lil
Enrico Boniforti/boniforti ii:juv mil
George Albinson:mun mci
Vinny Samways/vincent vinny samways/vincent samways:tot sev
Domenico Caso/mimmo caso:int nap
Didier Christophe:asm lil
Louis Floch:psg asm
Antonio Oviedo:atm sev
Zoran Njeguš:atm sev
Toni Moral:rma fcb
Harold Halse:mun che
Tommy Lucas/thomas lucas:mun liv
Tom Chorlton:mun liv
Aredio Gimona:juv mil
Arnaud Dos Santos:asm lil
Bernard Guignedoux:psg asm
Billy Blyth/william naismith blyth/william naismyth blyth:mci ars
François Ludo:asm len
Georges Dard:om sev
Jean-Pierre Destrumelle/destrumelle:psg om
Jean-Pierre Dogliani/pierre dogliani:psg om asm
Lamberto Leonardi:juv rom
Omar da Fonseca:psg asm
Raúl Conti/raoul conti:asm juv
Joe Cassidy/joseph cassidy:mun mci
Romain Sartre/romain jacques sartre:ol len
Amador Lorenzo:rma fcb
Tony Marchi/anthony marchi:tot juv
Enzo Gambaro:mil nap
Giuseppe Rizzi:mil int
Gonzalo Díaz Beitia/gonzalo beitia:fcb atm
Narciso Soldan:mil int
Pierluigi Ronzon/pier luigi ronzon:mil nap
Pietro Grosso:mil rom
Sergio Pellizzaro:int rom
Vito D'Amato:int rom
Simone Andrea Ganz/simone ganz:juv mil
Gaëtan Robail:psg len
Danny Granville/daniel granville/daniel patrick granville:mci che
Emilio Guerra/jose emilio guerra:fcb atm
Henry Boyd:mun ars
Juan José Enríquez/juanjo/juanjo enriquez:fcb atm
Monchín Triana:rma atm
Julián Rubio/julian rubio sanchez:fcb sev
José Juan Luque:atm sev
Cesare Valinasso:juv rom
Savino Bellini:juv mil int
Nigel Spackman/nigel james spackman:che liv
Cosme Vázquez:rma atm
Mino/mino serrano/bernardino serrano mori:rma sev
Caesar Jenkyns:mun ars
Vinicio Verza:juv mil
Mirko Conte/mirco conte:int nap
Mario Barluzzi/dario barluzzi:mil int
Giacomo Faticanti:juv rom
Marco De Marchi:juv rom
Jon Macken:mun mci
Enrico Candiani/enrico aldo candiani:juv mil int
David Speedie/david robert speedie:che liv
Oliver Jürgens:int rom
Julio Díaz:atm sev
Eduardo Ordoñez:rma atm
Tibor Szalay/tibor szalay csikos:fcb sev
Gustavo Carrer:mil int
Juan Carlos Gómez Díaz:atm sev
Paolo Viganò:juv rom
James McNaught/james rankin mcnaught:mun tot
Éric Cubilier:psg asm len
Patrick Colleter:psg om
Bill Berry/william berry/william alexander berry:mun tot
Alf Hanson:che liv
André Nagy/andrej prean nagy/andras nagy/andrej nagy:om bay
Bernard Gardon:asm lil
Bernard Lefèvre:om lil
Joaquín Parra:rma atm
Fred Pagnam:ars liv
Christophe Delmotte:ol len
Eric Westwood:mci che
Ernesto Tomasi:juv rom
Frédéric Meyrieu:om len
Steffen Karl:mci bvb
Jean-Pierre Bade:om len
Marco Zamboni:juv int nap
Patrick Delamontagne:om asm
Yves Chauveau:ol asm
Žarko Olarević/olarevic:om lil
Egidio Morbello:int rom
Dominique Rustichelli:om lil
Francesco Soldera/soldera i:mil int
Giuseppe Massa:int nap
Mark Falco:che tot
Massimo Silva:mil int
Maurizio Turone:mil rom
Mirko Taccola:int nap
Armando Tre Re:nap rom
Percy Humphreys:che tot
Frank Barrett/francis barrett:mun mci
Stefano Gori:juv mil
Thomas Reid/thomas joseph reid:mun liv
Antonio León Amador/leoncito:rma sev
Di Jones/david jones:mun mci
George Hunt:ars tot
Gordon Davies/gordon john davies:mci che
Jimmy Broad/james broad/james board:mun mci
Juan de Cárcer:rma atm
Yannick Quesnel:om asm
José María Quevedo:atm sev
Mike Pinner/michael john pinner:mun che ars
Jack Kirwan/john kirwan:che tot
Laurent Charvet/laurent jean charvet:mci che
Tony Coton/anthony philip coton:mun mci
Jürgen Schütz:bvb rom
Jürgen Wegmann:bay bvb
Mario Astorri/astorri:juv nap
Sébastien Chabbert:asm len
Tom Robertson/thomas robertson:mun liv
Jimmy Sharp/james sharp:che ars
Carlo Petrini:mil rom
Domenico Maggiora:juv rom
Fausto Landini:juv rom
José María Martín Rodríguez/jose maria martin:fcb atm
Gianangelo Barzan/gian angelo barzan:mil rom
Giovanni Bia:int nap
Antonio Blasevich/ante toni blazevic/ante blazevic:int nap
Renato Bodini/bodini ii:mil rom
Friedrich Kominek/fritz kominek:om len
Giorgio Braglia:mil nap rom
Andrew Swann:ars tot
Giorgio Mariani:int nap
Frank Mann/frank drury mann:mun mci
Celestino Celio:mil int rom
Philippe Brunel:om lil len
Jimmy Algerino:psg asm
Bill Julian/john william julian:ars tot
Frank Knowles:mun mci
Alan Harper:mci liv
Alioune Touré:psg mci
Antonio Tempestilli:int rom
Armando Diena/diena ii:juv int
Colin Viljoen:mci che
Dagui Bakari/dagui orphie bakari:lil len
Davide Dionigi:mil nap
Didier Santini:om lil
Gastone Prendato:juv rom
Giuliano Musiello:juv rom
Giuseppe Torriani:juv mil
Jean Deloffre:psg len
John Hunter/sailor hunter:ars liv
Nicolas Laspalles:psg len
Raoul Noguès/raul nogues:om asm lil
Jimmy Turnbull:mun che
Sarr Boubacar/saar boubacar:psg om
Sauveur Rodriguez:om ol
Ivo Šuprina:ol nap
Antonio Ferrara/antonio francisco ferrara/ferrara ii:int nap
Fausto Pizzi:int nap
Franco Zaglio:int rom
Giovanni Vincenzi:int nap
Juan José Estella/juan estella salas:fcb sev
Massimo Orlando:juv mil
Mauro Milanese:int nap
Paddy Sloan:mun ars mil
Roberto Policano:nap rom
Walter De Vecchi:mil nap
George Livingstone:mun mci liv
James McBride:mci liv
Alex Steel/alexander steel:fcb mci tot
Barney Daniels:mun mci
Bill Ridding/william ridding:mun mci
Billy Brawn:che tot
Chris McGrath:mun tot
Harry Storer, Sr./harry storer:ars liv
Enrique Morán:fcb atm
Javier Barroso:rma atm
Jackie Sheldon/john sheldon:mun liv
Laurie Brown/laurence brown:ars tot
Mario Bo:juv int
Mickey Hamill/michael hamill:mun mci
Micky Hazard/michael hazard:che tot
Enrico Alberto/henri alberto:ol asm
Stan Crowther/stanley crowther:mun che
Tommy Caton:mci ars
Ali Lukunku/maboula ali lukunku/mabula lukunku:asm lil
Stéphane Pichot:psg lil
Roberto Antonelli:mil rom
Jimmy Robertson/james gillen robertson:ars tot
Jimmy Bullock/james bullock:mun mci
Joseph Dayo Oshadogan/joseph oshadogan:asm rom
Cinzio Scagliotti:juv mil
Pablo Olmedo:rma atm
Celso Battaia:mil int
Oreste Benatti:nap rom
Serge Blanc:om ol
Simone Boldini:mil nap
Angelo Bollano/angelo bollano bisio:om mil
Giovanni Bolzoni:mil int
Pietro Bronzini:mil int
Nazzareno Canuti:mil int
Luigi Forlano:juv mil
Sid Jones/sidney jones:mun ars
Arthur Elliott:ars tot
Odoacre Chierico:int rom
Claude Peretti:om asm
Cristian Daminuță/christian daminuta/cristian alexandru daminuta:mil int
Jack Diment:juv mil
Elpidio Coppa:mil int
Miguel Gual Agustina:fcb sev
Dražen Brnčić:mil int
Jean-Marie Aubry:asm lil
William Charles Lambe:fcb ars
Jimmy Armstrong/james william armstrong:che tot
Frédéric Brando:om asm
Guido Gianfardoni:juv int
Jean-Louis Leonetti:psg om
Kelly Berville/kelly mathurin berville:ol len
Lilian Martin:om asm
Luca Mondini:int nap
Maik Walter/marius walter:asm lil
Michel Lafranceschina:lil len
Miladin Bečanović:om lil
Daniele Daino:mil nap
Thadée Polak:ol len
William Jordan/johnny jordan/john william jordan/william john jordan:tot juv
Astutillo Malgioglio:int rom
Carmine Gautieri:nap rom
Colin Lee:che tot
Francesco Vincenzi:mil rom
Giancarlo Pasinato/gian carlo pasinato:mil int
Giorgio Lucenti:nap rom
Ivano Trotta:juv nap
Joe Bacuzzi:mci che ars
Mariano Tansini:mil nap
Mario Da Pozzo:int nap
Mario Renosto/renosto ii:mil rom
Massimo Tarantino:int nap
Mauro Gatti:int nap
Nicola Zanini:juv nap
Paolo Sirena:int rom
Paolo Todeschini:mil nap
Petar Manola:ol nap
Renato De Manzano:mil int
Sergio Marchi:mil int
Sergio Morin:int nap
Steve Walford/stephen joseph walford:ars tot
Walter Pontel:int nap
Jeffrey Hoogervorst:rma fcb
Abe Hartley:ars liv
Alf Bellis/alfred bellis:mun mci
Bert Badger:ars tot
Bill Dale/william dale:mun mci
Bob Turnbull/robert hamilton turnbull:che ars
Charles Ambler/charles james ambler:ars tot
Charlie Satterthwaite:ars liv
David Nelson:ars tot
Colin Pates/colin george pates:che ars
José Carlos Castillo García-Tudela:fcb atm
Gerry Baker/gerard austin baker:mci che
Herbert Broomfield:mun mci
Terry Gibson:mun tot
Jean Romaric Kevin Koffi/kevin koffi:nap rom
Jimmy Carter:ars liv
John Moody:mun ars
José María Cabo Puig:rma atm
Nikola Simić:om ol asm
Miguel Ángel Pérez/miguel perez:asm rma
Neil Heaney:mci ars
Neil McBain:mun liv
Peter Kyle:ars liv tot
Ramón de Mendizábal:rma atm
Augustus Beeby/augustus richard beeby:mci liv
Thomas McNulty:mun liv
William Campbell/william cecil campbell:mun ars
William Hunter:mun liv
Bobby Mimms/robert andrew mimms:mci tot
Francesco Baldini:juv nap rom
Burkhard Segler:bay bvb lev
Billy Walsh/william walsh:mun mci
Luca Ceccarelli:mil int
David Black/david gibson black:ars tot
Joe Clare/joseph clare:mci ars
Lucas Lavallée:psg lil
Farid Alfa-Ruprecht:mci lev
Giorgio Bernardin:int rom
Piero Betello:nap rom
Jonatan Binotto/jonathan binotto:juv int
Giacomo Blason:nap rom
Aquilino Bonfanti:mil int
Mariano Arini:nap rom
Alfonso Albéniz/alfonso albeniz jordana:rma fcb
James Blair:mci ars
Ted Savage/robert edward savage:mun liv
Julio Munlloch:om fcb
Luigi Consonni:juv nap
Nicola Corrent:mil nap
Max Seeburg:che tot
Roger Vandooren:om asm lil
Tommy Farrell/thomas farrell:mci ars
Lino Grava:mil int
Enrique Normand/enrique normand faurie:rma fcb
Gennaro Acampora:int nap
Christophe Pignol:asm lil
Daniel Bernard:psg asm
Egidio Micheloni:juv mil
François Lemasson:psg om ol
Fred Howe:mci liv
Gilbert Bonvin:ol len
Henri Zambelli:om ol
Jean-Manuel Thétis:om sev
Jean Belver:om ol
Jean Palluch/jan palluch/jean paluch:om ol asm
Johnny Ecker:om lil
Julien Stopyra:om asm
Nicolas Bonnal:asm lil
Pascal Fugier:om ol
Pascal Zaremba:psg len
Nicolas Raynier:asm lil
Roger Carré:lil len
Serge Roy:om asm
Stéphane Pédron:psg len
Umberto Menti:juv mil nap
William N'Jo Léa:psg len
Éric Decroix:om lil
Achille Fraschini:int nap
Aleksandar Aranđelović:atm mil rom
Alessandro Savelli:mil int
Carlo Villa:mil int
Egidio Turchi:int nap
Gianluca Francesconi:juv nap
Giannantonio Sperotto:nap rom
Jim McCalliog:mun che
Mattia Graffiedi:mil nap
Michele De Nadai:mil rom
Natale Masera:int nap
Nello Di Costanzo:mil nap
Nicola Ferrara/ferrara i/nicola guillermo ferrara/nicolas guillermo ferrara:int nap
Paolo Jacobini:nap rom
Raffaele Longo:nap rom
Roberto Scarnecchia:mil nap rom
Salvatore Ferraro:mil int
Stefano Lombardi/stephano lombardi:mil int nap
Umberto Guarnieri:mil int
Harry Rowley:mun mci
Alessandro Livi:mil int
Alf Edge/alfred edge:mun mci
Allan Young/allan robert young:che ars
Bert Sproston:mci tot
Bill Gorman:mun liv
Billy Felton/william felton:mci tot
Clive Wilson/euclid aklana wilson:mci che tot
Gianluca Luppi/gian luca luppi:juv nap
David Jenkins/david john jenkins:ars tot
Filippo Mancini:mci int
Fred Williams/frederick williams:mun mci
Graham Moore:mun che
Rafael de Diego:rma sev
Jack Fitchett/john fitchett:mun mci
Joe Bradshaw:che ars
Joe Brough/joseph brough:liv tot
John Ryan:mci ars
Kevin Stead:ars tot
Mark Seagraves:mci liv
Pat Finnerhan/patrick finnerhan:mci liv
Peter Bodak/peter john bodak:mun mci
Ralph Gaudie:mun ars
Stephen Pears:mun liv
Ted Birnie/edward lawson birnie:che tot
Dante Di Benedetti:nap rom
Gian Piero Ghio:int nap
Ferdinand Bruhin:om ol
Thomas Fitchie/thomas tindal fitchie:ars tot
Tom Stanton/thomas stanton:ars liv
Tom Wilcox:mun ars
Tommy Meehan:mun che
William Dickson/bill dickson/billy dickson:che ars
Chahreddine Boukholda/chano boukholda:asm lil
Domenico Fontana:mil nap
Alfredo Mazzoni:int rom
Antonio Bacchetti:int nap
Giancarlo Bacci/gian carlo bacci:mil rom
Dario Baccin:juv nap
Julio Bavastro:mil int
Ernie Goldthorpe/ernest holroyde goldthorpe:mun tot
Francisco Moraleda:rma atm
Harold Voyer:psg len
Giorgio Barbolini:int rom
Cesare Benedetti:om rom
Francis Hédoire:psg len
Patrice Marquet/patrick marquet:psg len
Helmut Schmidt/h schmidt/schmidt helmut:bay bvb
Santos Bedoya/santos bedoya lopez:rma sev
Sauro Catellani:int nap
Carlo Cevenini/cevenini v:mil int
Ramón de Pablo Marañón/ramon maranon:fcb atm
Davide Cordone:mil int
Victoriano de Santos:fcb atm
Luciano Lizárraga Goenaga:rma fcb
Bernard Héréson:psg len
Pascal Havet:psg ol
Camillo Fenili/camillo fenilli:juv nap
Carlo Payer:juv int
Claude Robin:ol lil
Gérard Lanthier:psg ol
Jean-Claude Nadon:ol lil len
Jean-Marc Martinez:om ol
José Arana Goróstegui/jesus jose arana:fcb atm
Marcel Defalco/marcel de falco:psg om
Marcel Nowak:ol asm
Pascal Rousseau:om lil
Philippe Chanlot:om lil
Pires Constantino:om ol
Thierry Rabat:psg lil len
William Devlin:om liv
Adelio Moro:mil int
Adelmo Prenna:nap rom
Angelo Spanio:nap rom
Antonio Criscimanni:nap rom
Carlo Alberto Quario/carlo quario:int nap
Eduardo Endériz:fcb sev
Emilio Gattoronchieri:mil int
Enzo Matteucci:int rom
Fabio Di Sauro:mil int
Gabriele Grossi:nap rom
Giuseppe Incocciati:mil nap
Jone Spartano/ione spartano:nap rom
Marco Quadrini:nap rom
Oliviero Mascheroni/oliver mascheroni:mil int rom
Pietro Rebuzzi:mil int
Umberto Visentin/visentin iii:int nap
Vittorio Dagianti:nap rom
Luigi Liguori:lil nap
Abraham Foxall:ars liv
Adam Carson:mun mci liv
Maximiliano Cantera:rma fcb
Andrew McCowie:ars liv
Andy Hill/andrew rowland hill:mun mci
Bill Cartwright/william cartwright:che tot
Billy Minter/william james minter:ars tot
Chris Jones/christopher jones/christopher harry jones:mci tot
Daniel Hurst/dan hurst:mun mci
David Hannah:ars liv
George Hicks/george wolstenholme hicks:mun mci
Giuseppe Ticli:mil int
Guy Ipoua:atm sev
Harry Wilding:che tot
Liam Jacob:mun liv
Horace Blew/horace elford blew:mun mci
Manuel Fernández Valderrama/manuel valderrama:rma atm
Ramón de Cárdenas:rma atm
Jack Hall/john hall:mun tot
Jack Quinn:mun mci
James Buchan:mci ars
James Cairns:mun mci
Jason Cundy/jason victor cundy:che tot
Jimmy Whitehouse:mun mci
John Christie:mun mci
Keivan Zarineh:juv rom
Len Langford/leonard langford:mun mci
Raouf Mroivili:om asm
Marco Bonura:mil int
Neil McNab:mci tot
Ronny Toma/ronny diuk toma:mil int
Dinu Sânmărtean:rma mci bay
Stanley Briggs:ars tot
José María Sansinenea:rma atm
Paul-Ferdinand Heidkamp/ferdinand heidkamp:bvb lil
Luigi Boccolini:int nap
Mario Bonivento:juv nap
Guglielmo Borgo:juv mil
Mario Cevenini/cevenini ii:mil int
Frank Pearson:mci che
Billy Sperrin:che tot
Régis Roch:om asm
Jacques Rémond:psg asm
Ángel Oliveros/angel oliveros jimenez:fcb sev
Adolfo Bracero Garcia:rma sev
Arseni Comamala López-Del Pan/arsenio comamala:rma fcb
Norman Wood/norman arthur wood:che tot
Paddy McGuire/patrick mcguire:mun mci
George Lake/george andrew lake:mci che
Ernesto Boglietti/boglietti i:juv int
Claude Lowitz:psg om
Dick Foss:che tot
George Payne/george clark payne:ars tot
Pablo Lemmel Malo de Molina:rma atm
Arménak Erévanian/armenach erevanian/arnienak erevanian:om len
Luis Miranda Junco:rma fcb
Jacky Planchard:psg lil
Bernard Bureau:psg lil
Christian Zajaczkowski:psg len
Dominique Leclercq/dominique leclecq:psg lil len
Guy Hatchi:om ol
Henri Lewandowicz:ol lil
Luigi Milano:nap rom
Michel Habera/michal habera:ol asm
Michel N'Gom:psg om
Nebojša Zlatarić:om len
Roland Clauws:lil len
Éric Péan:ol lil
Alessandro Vitali:mil nap
Dino Panzanato:int nap
Italo Zamberletti:asm int
Luciano Sola:mil nap
Luis Soto Valverde:fcb sev
Ugo Rietmann:mil int
Vicente Morera Amigo:fcb sev
Andrea Briotti:nap rom
Bert Read/read:mun mci
Bill White/william bill white/william white:ars liv
Bob Milarvie/robert milarvie:mun mci
Buchanan Sharp:che tot
Charlie Hewitt:liv tot
Colin Waldron:mun che
Foster Hedley:mci tot
George Travers/james edward travers:mun tot
Harry Erentz:mun tot
José García-Nieto Romero/jose garcia nieto/nieto:fcb atm
Marco Varaldi:mil int
Matteo Deinite:mil int
Paul Arnold Walty:juv mil
Paolo Ginestra:mil int
Sandy MacFarlane:che ars
Giulio Rossi:juv mil
Sid Tickridge/sidney tickridge:che tot
Tom Forman/thomas forman:mci tot
Tommy Gipps/thomas savill gipps:mun tot
Wilf Woodcock:mun mci
William Smith:mun mci
William Tait:mun mci
David Linde:fcb sev
Edoardo Artistico:nap rom
Claudio Bandoni:int nap
Ramoní:fcb sev
Eric Gemmell:mun mci
Victor Da Silva:asm lil
Antonio De Miguel:rma atm
Cándido Martínez:rma atm
Lycurgus Burrows:ars tot
Ramoní (1946)/ramoni/ramon diaz cruz:fcb sev
Darío de Arana:rma atm
Joseph Moreira:om len
Francisco Pérez de Guzmán:rma sev
Hubert Graczyk:mun ars
José María Benguria:rma atm
Juan Pablo Barrero:rma sev
Orlando Bocchi:mil int
Agostino Gamba:juv nap
Giovanni Busoni:int nap
Mario Bussich:int rom
Renato Cappellini (1914)/renato cappellini:nap rom
Peter Proudfoot:mun che
Hugh Morgan:mun mci
Cesare Cevenini/cevenini iv:mil int
Olivier Roussey:om ol
Fernando Ferrús:rma fcb
Miguel Ángel Valcárcel:fcb atm
Aidan McQueen:om juv
Alphonse Cassar:om lil
André Perrin:ol lil
Antonio Payer:juv int
Miguel Ángel Lamata Bravo:atm sev
Christian Delachet:om asm
Corrado Gariglio/gariglio ii:juv nap
Daniel Viaene:om lil
Fernand Devlaminck:ol lil
Frédéric Zago:ol asm
Georges Duffuler:lil len
Georges Prost:ol asm
Hans Mayer Heuberger:juv mil
Jean-Jacques Kretzschmar/jean jacques kretschmar:asm lil
Jean-Marc Valadier:ol asm
Jean-Pierre Orts:ol lil
José Pastinelli:om lil
Lucien Farmanian:om ol
Luigi Pirovano:juv mil
Mario Nocentini:om asm
Oscar Frey:om juv
Pierre Angel:om lil
René Bocchi:ol lil
Robert Germain:asm lil
Roberto Luis La Paz/roberto la paz/luis la paz:om asm nap
Zbigniew Misiaszek:om ol lil
Cristiano Scapolo:int nap rom
Eugenio Negri:mil int
Matteo Villa:mil nap
Domenico Gariglio/pietro gariglio/gariglio i:juv nap
Vincenzo Occhetta:juv mil
Andie Newton:mun mci
Bill Whittaker:che liv
David Copeland:che tot
Edmund Hottor/edmund etse hottor:mil int
Henry Race:mci liv
Jack Chaplin/john fowler chaplin/jonathan fowler chaplin:mci tot
James Saunders:mun che
Joe Spottiswood/joseph dominic spottiswood:mci che
Tommy Harmer:che tot
Tommy Hynds/thomas hynds:mci ars
William Douglas:mun mci
Angelo Balbiani:juv int
Mario Bandirali:juv mil
William Whitton:che tot
Luigi Binda:mil int
Habeeb Ogunneye:mun ars
Ricardo Uribarri:rma atm
Francisco Campos:rma sev
Simon Flak:asm len
Rafael Suárez:rma atm
Helmut Nerlinger:bay bvb
Bruno Berra:mil nap
Theodor Rieländer:bvb lev
Filippo Citterio:mil nap
Ulderico Meanti:mil nap
Luigi Giunta:juv mil
Wolfgang Vöge:bvb lev
Santiago Losada Amor:rma atm
Dionisio Collavini:int nap
Pietro Valenzano:int nap
Henri Braizat:om lil
Joseph Piatek:ol lil
Thorsten Wörsdörfer/thorsten woersdoerfer:bay lev
Albert Domenech:om ol
Alfred Leonard Caiels:om tot
Anthony Garcia/tony garcia:asm lil
Antoine Keller:om asm
Tom Pratt/thomas peet pratt:ars tot
Claude Petyt:asm lil
Francis Magny:asm lil
Guy Campiglia:asm lil
Jacques Casolari:om lil
Jean-Claude Chemier:ol lil
Jean-Pierre Knayer:om ol lil
Jean-Pierre Mottet:lil len
Jérôme Lorant:psg om
Michel Albaladéjo:om lil
Orlando Gauthier:om lil
Philippe Piette:om lil
Robert Meuris:asm lil
Roger Ricort:asm lil
Roger Tivoli:om lil
Rolland Ehrhardt/roland ehrardt/roland ehrhardt:om lil
Éric Benoit:om asm
Antonio Da Sacco:mil int
Arnaldo Woelkel:mil int
Brenno Fontanesi:mil nap
Carlo Hopf:mil int
Ernani D'Alconzo:int nap
Gianni Marco Sansonetti/gianni sansonetti/marco sansonetti:int nap
Giorgio Granata:mil nap
Giuseppe Gaggiotti:int nap
Guglielmo Gajani/guglielmo gaiani:mil int
Luciano Monticolo:mil nap
Luigi Ganelli:mil nap
Luigi Rosellini:mil nap
Pacifico Cuman:int nap
Rocco Ranelli:mil nap
Romano Penzo:mil int
Rubens Pasino:juv nap
Sergio Tenente:mil rom
Tiziano Manfrin:mil int
Georges Taberner:ol asm
Herbert Rothwell:mun mci
Eversley Mansfield:mun mci
Frank Dyer/francis dyer:mci ars
Norman Smith:che tot
Jimmy Caldwell:ars tot
Renzo Aldi:int nap
Ermanno Alloni:int rom
Joe Moffatt/joseph moffatt:mci tot
Fred Milnes/frederick houghton milnes:mun tot
Shu'aib Kabir/duniya ba hutu:fcb bay
Sunday Olayemi:che liv
Ibrahim Oreagba/special k:che nap
Isaac Olusola Akindutire:che nap`;
