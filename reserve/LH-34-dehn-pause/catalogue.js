// Stable keys shared by all 40 selections. One row per movement.
const Catalogue=(()=>{
 const data=`
neck neck Nacken seitlich dehnen|Ein Ohr zur Schulter neigen, Schultern tief lassen. Seite wechseln.
look turn Schulterblick|Kopf langsam nach links und rechts drehen, Kinn waagrecht halten.
nod nod Kleines Nicken|Kinn behutsam senken und wieder zur Mitte führen.
chin chin Kinn zurückziehen|Im Sitzen den Kopf waagrecht etwas zurückschieben und lösen.
diagonal neck Diagonale Nackendehnung|Schräg zur Achsel schauen, Kopf leicht neigen. Ohne Zug der Hände wechseln.
ear neck Schulteranker|Eine Hand hält die Sitzkante. Kopf behutsam zur Gegenseite neigen, dann wechseln.
tall breath Scheitel zur Decke|Aufrecht stehen, Hinterkopf lang nach oben denken. Kiefer lösen.
roll roll Schulterkreisen|Schultern langsam nach hinten kreisen lassen, dann Richtung wechseln.
shrug shrug Schultern heben und lösen|Beide Schultern sanft hochziehen und beim Ausatmen sinken lassen.
blades scapula Schulterblätter sammeln|Schulterblätter sanft zur Mitte führen, dann wieder breit werden lassen.
hug hug Selbstumarmung|Arme um die Schultern legen, oberen Rücken leicht runden. Oberen Arm wechseln.
cross open Arm vor der Brust|Einen Arm quer heranführen, am Oberarm locker unterstützen. Seiten wechseln.
chest chest Brust öffnen|Arme seitlich öffnen, Handflächen nach vorne drehen und wieder lösen.
door angel Türrahmen-Dehnung|Unterarm an einen festen Türrahmen legen, Brust leicht wegdrehen. Seite wechseln.
angel angel Wand-Engel|Rücken zur Wand, angewinkelte Arme langsam aufwärts und zurück führen.
reach reach Berg mit Armhebung|Im Stand die Arme mit der Einatmung anheben und wieder senken.
side side Halbmond im Stand|Einen Arm über Kopf führen und zur Gegenseite neigen. Wechseln.
star raise Sternhaltung|Beine öffnen und beide Arme seitlich lang ausstrecken, Hals lang lassen.
hand reach Hände zum Himmel|Finger verschränken, Handflächen sanft nach oben schieben und lösen.
behind chest Schulteröffnung hinten|Hände locker hinter dem Rücken fassen, Brustbein leicht anheben.
tri triceps Trizepsdehnung|Eine Hand zum oberen Rücken führen. Ellenbogen nach oben richten. Seite wechseln.
eagle hug Adlerarme|Oberarme kreuzen und Unterarme aufrichten, Ellbogen sanft heben. Wechseln.
prayer prayer Gebetshaltung|Handflächen vor der Brust aneinanderlegen, Schultern sinken lassen.
wrist wrist Handfläche dehnen|Arm nach vorn, Handfläche wegdrehen. Finger behutsam nach oben ziehen. Seite wechseln.
backhand wrist Handrücken dehnen|Arm lang, Finger nach unten sinken lassen. Hand sanft beugen. Seite wechseln.
fan fingers Finger auffächern|Finger weit spreizen, dann zu einer lockeren Faust schliessen.
piano fingers Fingerfolge|Daumen nacheinander mit jeder Fingerspitze berühren, dann zurück.
rotate wrist Unterarme drehen|Ellenbogen am Körper lassen, Handflächen abwechselnd oben und unten zeigen.
wrists wrist Handgelenke seitwärts|Unterarme auflegen. Hände langsam zur Daumen- und Kleinfingerseite bewegen.
curl curl Ellbogen beugen|Unterarme mit offenen Händen zu den Schultern führen, dann langsam strecken.
float raise Armwellen|Die Arme langsam seitlich auf Schulterhöhe schweben lassen und wieder senken.
circle angel Ellbogenkreise|Fingerspitzen auf die Schultern legen, mit den Ellbogen kleine Kreise ziehen.
pendulum hinge Armpendel|Mit einer Hand abstützen. Freien Arm locker pendeln lassen. Wechseln.
slide reach Wandgleiten|Hände an einer Wand hochgleiten lassen, nur so weit wie angenehm.
rotator scapula Unterarme öffnen|Ellbogen an der Taille halten und die Unterarme nach aussen führen.
table table Langer Rücken am Tisch|Hände auf einen stabilen Tisch legen, Hüfte zurück und Rücken lang ziehen.
twist twist Drehsitz|Aufrecht sitzen, Arme kreuzen und den Brustkorb zu beiden Seiten drehen.
cat sitcat Katze und Kuh im Sitzen|Hände auf die Oberschenkel legen. Rücken runden, dann Brustbein heben.
tilt tilt Beckenwippe|Im Sitzen das Becken behutsam vor und zurück rollen.
fold sitcat Sitzende Vorbeuge|Auf einem festen Stuhl über die Oberschenkel neigen. Arme locker hängen lassen.
extend sitextend Brustwirbelsäule strecken|Oberen Rücken sanft über eine feste Stuhllehne öffnen, Kopf mitführen.
seatside seatside Sitzender Seitbogen|Aufrecht sitzen, eine Hand seitlich hinabgleiten lassen. Wechseln.
bow hinge Halbe Vorbeuge|Im Stand Knie weich halten und den langen Oberkörper aus der Hüfte nach vorne neigen.
arch chest Kleine Rückbeuge|Hände ans Becken legen, Brustbein etwas nach oben richten. Hals lang lassen.
openbook chest Buch öffnen im Stand|Beide Arme nach vorn strecken. Einen Arm mit dem Brustkorb seitlich öffnen. Wechseln.
rib breath Flankenatmung|Hände seitlich auf die Rippen legen und spüren, wie sie sich beim Atmen bewegen.
breath sitbreath Atem beobachten|Im Sitzen den Atem natürlich kommen und gehen lassen.
belly sitbreath Bauchatmung|Hand locker auf den Bauch legen und die Atembewegung beobachten.
count breath Atemzüge zählen|Die Ausatmungen bis fünf zählen. Ohne Atempausen von vorne beginnen.
jaw breath Kiefer lösen|Zähne voneinander lösen und die Zunge entspannt im Mund ruhen lassen.
face breath Gesicht entspannen|Stirn, Augen und Wangen nacheinander weich werden lassen.
scan sitbreath Körperreise|Im Sitzen die Aufmerksamkeit langsam von den Füssen bis zum Scheitel lenken.
palms prayer Hände wärmen|Handflächen sanft reiben, dann die Wärme in Ruhe spüren.
heavy sitbreath Schwere Arme|Unterarme auf den Oberschenkeln ablegen, Finger und Schultern loslassen.
release sitbreath Sitzkontakt spüren|Gewicht an beide Sitzbeinhöcker abgeben. Bauch und Becken entspannt lassen.
ground breath Fusskontakt|Im Stand Fersen und Fussballen wahrnehmen und das Gewicht gleichmässig verteilen.

hip lunge Hüftbeuger im Schrittstand|Kleinen Schritt zurück machen. Becken aufrecht nach vorn schieben. Wechseln.
quad quad Vorderen Oberschenkel dehnen|Mit Halt eine Ferse zum Gesäss führen und bei Bedarf am Knöchel halten. Seite wechseln.
ham ham Beinrückseite im Sitzen|Eine Ferse vorne aufsetzen, Knie leicht gebeugt. Mit geradem Rücken vorlehnen. Seite wechseln.
four fourseat Sitzende Vier|Knöchel locker auf den anderen Oberschenkel legen. Hüfte nach vorne neigen, Knie frei lassen. Seiten wechseln.
adductor lateral Innenschenkel dehnen|Breit stehen. Gewicht auf eine Seite bringen, gegenüberliegendes Bein lang lassen. Wechseln.
outer side Äussere Hüfte dehnen|Mit Halt einen Fuss hinter den anderen stellen, Hüfte leicht nach aussen schieben. Wechseln.
kneeup seatedmarch Knie zur Brust im Sitzen|Hinter einem Oberschenkel fassen und das Bein sanft anheben. Wechseln.
calf calf Waden an der Wand dehnen|An der Wand abstützen. Hinteres Bein lang, Ferse am Boden. Wechseln.
soleus calf Tiefe Wade dehnen|Im kurzen Schrittstand beide Knie etwas beugen, hintere Ferse unten lassen. Wechseln.
toe ankle Fussrücken strecken|Im Sitzen ein Bein leicht anheben. Fuss sanft lang machen und lösen. Wechseln.
toepull ham Fusssohle dehnen|Im Sitzen den Fuss bequem ablegen. Zehen vorsichtig zum Schienbein ziehen. Wechseln.
heel heel Fersenheben|Mit sicherem Halt auf beide Fussballen steigen und langsam absenken.
rock sway Gewicht verlagern|Mit Halt das Gewicht langsam von einer Seite zur anderen bringen.
tree tree Baum mit Bodenkontakt|Eine Fussspitze neben dem Standbein absetzen, Hände vor der Brust. Wechseln.
balance balance Einbeinstand mit Halt|An einer stabilen Lehne festhalten. Einen Fuss leicht abheben, Seite wechseln.
walk steps Seitwärts gehen|Bei genügend Platz zwei Schritte zur Seite gehen, dann zurück.
line march Auf einer Linie gehen|Neben einer Wand langsam einen Fuss direkt vor den anderen setzen.
ankle ankle Fusswippe|Im Sitzen Fersen aufsetzen. Vorfüsse heben und absenken.
circles ankle Fusskreise|Im Sitzen einen Fuss leicht anheben und in beide Richtungen kreisen. Wechseln.
abc ankle Fussalphabet|Mit der Fussspitze im Sitzen kleine Buchstaben in die Luft schreiben. Wechseln.
spread ankle Zehen spreizen|Beide Füsse aufsetzen. Zehen auffächern und wieder locker lassen.
grip ankle Zehen greifen|Im Sitzen Zehen leicht in den Boden krallen, dann lang ausstrecken.
slideheel heelpull Ferse heranziehen|Im Sitzen eine Ferse am Boden unter den Stuhl ziehen und wieder vorführen. Wechseln.
knee knee Knie strecken|Im Sitzen abwechselnd einen Unterschenkel langsam anheben und senken.
seated seatedmarch Hüftmarsch im Sitzen|Auf einem festen Stuhl abwechselnd ein Knie anheben und wieder absetzen.
kickback quad Kniebeugung im Stand|Mit Halt abwechselnd eine Ferse nach hinten anheben und wieder abstellen.
hipside abduct Bein seitlich anheben|An der Lehne festhalten. Ein Bein seitlich führen, Oberkörper aufrecht lassen. Wechseln.
hipback hipback Bein nach hinten führen|Mit Halt das gestreckte Bein leicht nach hinten führen, Rücken ruhig halten. Wechseln.
stand sit Aufstehen vom Stuhl|Von einem stabilen Stuhl kontrolliert aufstehen und langsam wieder hinsetzen.
squat squat Kniebeugen|Hüfte nach hinten schieben, beide Knie beugen und kontrolliert aufrichten.
chair chair Yoga-Stuhl|Knie leicht beugen, Gesäss zurück und Arme schräg nach oben führen.
warrior warrior Krieger I|Im Schrittstand das vordere Knie leicht beugen und Arme anheben. Seite wechseln.
warrior2 warrior2 Krieger II|Breit stehen, vorderen Fuss ausdrehen. Knie darüber beugen, Arme seitlich strecken. Seite wechseln.
triangle side Dreieck im Stand|Breiter Stand, einen Fuss ausdrehen. Hand zum Oberschenkel führen, anderen Arm heben. Wechseln.
pyramid hinge Pyramide mit Halt|Im kurzen Schrittstand Hände an die Lehne legen, mit langem Rücken vorbeugen. Wechseln.
goddess lateral Göttinnenhaltung|Breit stehen, Füsse leicht ausdrehen. Knie Richtung Zehen beugen, Arme öffnen.
balancebend tree Standwaage mit Halt|Mit beiden Händen abstützen, Oberkörper etwas vorbeugen und ein Bein nach hinten führen. Wechseln.
dog table Hund an der Wand|Hände an die Wand legen. Zurücktreten und den Rücken lang werden lassen.
moon side Friedvoller Krieger|Aus dem breiten Schrittstand den vorderen Arm nach oben führen und leicht zurückneigen. Wechseln.
chairtwist twist Stuhldrehung mit Lehne|Seitlich auf einem Stuhl sitzen und den Brustkorb sanft zur Lehne drehen. Wechseln.
root reach Palme mit Halt|An einer Lehne festhalten, einen Arm nach oben strecken und beide Fersen anheben. Dann lösen und wechseln.
anklestretch ankle Fuss im Sitzen heranziehen|Bein nach vorne strecken und Fuss behutsam zum Körper ziehen. Wechseln.
legrelax seatedmarch Beine ausschütteln|Im Sitzen Füsse dicht am Boden lassen, Beine locker ausschütteln.
restlegs sitbreath Knie entspannen|Im Sitzen Oberschenkel aufliegen lassen. Knie locker und Füsse flach am Boden.
seatheel ankle Fersenheben im Sitzen|Fussballen am Boden lassen und die Fersen langsam heben und senken.
press ham Oberschenkel anspannen|Im Sitzen ein Bein lang ablegen. Oberschenkel kurz anspannen, wieder lösen. Wechseln.
wallbend wallsit Kniebeuge an der Wand|Rücken anlegen, Füsse etwas vor. Nur ein kleines Stück abgleiten und wieder aufrichten.
march march Zügig marschieren|Auf der Stelle gehen und die Arme im Wechsel mitnehmen.
reachstep steps Step-Jack|Einen Fuss zur Seite setzen und beide Arme öffnen. Zurück und wechseln.
punch boxing Schattenboxen|Im stabilen Stand abwechselnd gerade nach vorne boxen. Ellenbogen weich lassen.
wall wall Wand-Liegestütze|Hände an die Wand, Körper gerade halten. Ellenbogen beugen und wieder drücken.
plank wallhold Wandstütz|Unterarme an die Wand, Füsse etwas zurück. Den Körper lang halten und weiteratmen.
lunges lunge Rückwärtsschritte|Abwechselnd einen Fuss zurücksetzen und beide Knie leicht beugen.
vstep march V-Schritt|Zwei Schritte nach vorne auseinander, dann zwei zurück zusammen. Führung wechseln.
tap steps Seitliches Tippen|Abwechselnd die Fussspitze seitlich auftippen, Arme locker mitschwingen.
kneelift march Knie zum Handteller|Abwechselnd ein Knie heben und mit der gegenüberliegenden Hand antippen.
speed curl Speedball|Unterarme vor der Brust zügig umeinander kreisen. Richtung wechseln.
dig march Fersentipps|Abwechselnd eine Ferse vorne auftippen, dabei beide Ellbogen beugen.
throw reach Ballwurf ohne Ball|Im Stand einen imaginären Ball nach oben werfen und vor der Brust fangen.
down squat Tief und hoch|In die Knie gehen und Hände Richtung Boden bringen. Aufrichten und nach oben greifen.
row scapula Rudern im Stand|Beide Arme nach vorne strecken, Ellbogen zügig an den Rippen zurückziehen.
ski steps Skilanglauf am Platz|Kleine Schritte vor und zurück, die Arme gegengleich schwingen.
skate lateral Skaterschritte|Seitwärts schreiten, freien Fuss hinten auftippen und den Gegenarm vorführen.
drive reach Armzug zum Knie|Arme hochführen, dann beim Knieheben die Ellbogen nach unten ziehen. Wechseln.
push chest Brustpresse im Stand|Handflächen vor der Brust kurz gegeneinander drücken, nach vorne führen und lösen.
front march Flache Frontkicks|Beine abwechselnd nach vorne ausstrecken, Knie locker und Rumpf aufrecht lassen.
high boxing Boxen diagonal|Mit kleinen Schritten am Platz schräg nach vorne oben boxen. Seiten wechseln.
heelwalk march Schnelle kleine Schritte|Aufrecht am Platz mit kurzen, leisen Schritten gehen, Arme locker mitnehmen.
swing steps Seitwärtsschritt mit Armzug|Seitlich schreiten, beide Arme vor der Brust zusammenführen und wieder öffnen.
pull angel Lat-Zug ohne Gewicht|Hände über Kopf führen, Ellenbogen seitlich abwärts ziehen und wieder heben.
palm wall Wandstütz mit Handwechsel|Nahe an der Wand abstützen. Abwechselnd eine Hand kurz lösen, Becken ruhig halten.

gaze turn Blick zum Horizont|Blick entspannt in die Ferne richten, Kopf langsam zu beiden Seiten mitnehmen.
sigh breath Schultern ausatmen|Beim Ausatmen den Schultergürtel bewusst sinken lassen. Atem nicht erzwingen.
lower sitbreath Beine loslassen|Füsse im Sitzen leicht in den Boden drücken. Spannung lösen und nachspüren.
tuck ankle Zehen entspannen|Zehen kurz anheben, dann einzeln ablegen und die Fusssohlen spüren.
kneerock tilt Knie pendeln|Aufrecht sitzen und beide Knie sanft ein wenig nach rechts und links bewegen.
heeltoe sway Vor und zurück wiegen|Mit Halt das Gewicht langsam zwischen Fersen und Vorfüssen verschieben.
stride march Achtsame Schritte|Ganz langsam auf der Stelle gehen. Spüre das Abrollen jedes Fusses.
shin ankle Schienbein lockern|Im Sitzen Fussspitzen kurz anheben, locker absetzen und nachspüren.
loop wrist Handgelenke kreisen|Mit lockeren Händen kleine Kreise zeichnen. Richtung wechseln.
chestarm chest Brust und Bizeps öffnen|Arme tief seitlich strecken, Daumen nach hinten drehen. Brustbein heben.
wing hug Schulterblätter dehnen|Finger vor der Brust verschränken und die Hände nach vorne schieben.
calfchair ham Wade im Sitz dehnen|Ferse vorne aufsetzen, Fussspitze heranziehen und mit langem Rücken vorbeugen. Wechseln.
staff ham Sitzender Stab|Auf der Stuhlkante sitzen, Beine nach vorne strecken, Fersen erden und aufrichten.
butterfly fourseat Sitzender Schmetterling|Im Sitzen Knie bequem nach aussen öffnen, Fusssohlen zueinander führen. Ohne Druck lösen.
scales side Stehender Seitenwinkel|Breit stehen, Unterarm auf den gebeugten Oberschenkel stützen. Gegenarm diagonal verlängern. Wechseln.
salute reach Halber Sonnengruss|Arme einatmend heben, mit der Ausatmung aus der Hüfte leicht vorbeugen, wieder aufrichten.
marchwall wallhold Bergsteiger an der Wand|Mit beiden Händen an der Wand abstützen, abwechselnd ein Knie heranziehen.
clap steps Schritt mit Klatschen|Zur Seite treten und vor der Brust klatschen. Seite wechseln.
isofront forehead Stirn gegen die Hand|Kopf aufrecht halten, Stirn sanft gegen die Hand drücken, lösen. Weiteratmen.
isoside temple Seitlicher Handwiderstand|Hand an die Schläfe legen. Ohne Kopfbewegung sanft gegendrücken, dann lösen. Wechseln.
isorot cheek Drehimpuls gegen die Hand|Hand seitlich an die Wange legen, leichte Drehspannung ohne Bewegung aufbauen und lösen. Wechseln.
`;
 const movements=new Map(data.trim().split(/\n+/).map(line=>{
   const [title,note]=line.split('|'),[id,pose,...words]=title.split(' ');
   return [id,{id,pose,name:words.join(' '),note}];
 }));
 // Order within each column follows Training.zones.
 const columns=[
 [
 'neck look nod chin diagonal ear tall roll shrug hug wing blades',
 'cross reach hand tri eagle hug chest behind door slide table wing',
 'chest door behind arch reach side extend dog openbook chestarm salute star',
 'cross wrist backhand tri hand reach chestarm prayer eagle behind wing dog',
 'table twist cat fold extend seatside bow side dog hug openbook arch',
 'hip four adductor outer kneeup bow butterfly pyramid warrior ham scales quad',
 'quad ham hip calf soleus calfchair pyramid adductor staff anklestretch bow four',
 'calf soleus toe toepull anklestretch calfchair pyramid warrior dog staff hip ham'
 ],[
 'tall neck look nod diagonal chin roll hug eagle reach cat side',
 'eagle hug prayer dog star reach hand side warrior warrior2 moon salute',
 'arch star chest openbook warrior moon side cat extend prayer salute triangle',
 'prayer eagle hand reach star dog warrior2 moon scales triangle salute wrist',
 'cat twist chairtwist seatside fold bow dog side triangle arch moon salute',
 'tree warrior warrior2 goddess triangle hip four butterfly pyramid scales chair balancebend',
 'tree warrior warrior2 chair staff goddess pyramid scales balancebend triangle butterfly hip',
 'tree root staff warrior warrior2 triangle pyramid balancebend dog tall chair scales'
 ],[
 'jaw face gaze breath tall neck sigh shrug roll heavy scan count',
 'roll shrug sigh heavy pendulum hug float chest circle scan breath palms',
 'rib breath belly count sigh chest float openbook scan heavy tall arch',
 'palms fan piano loop rotate heavy pendulum float prayer hug scan wrist',
 'scan belly tilt cat fold twist seatside release rib breath hug rock',
 'release tilt rock belly kneerock scan four fold legrelax lower restlegs butterfly',
 'restlegs legrelax kneerock slideheel rock lower scan stride heeltoe seatheel seated ground',
 'ground heeltoe stride tuck grip spread circles ankle lower shin seatheel scan'
 ],[
 'neck look nod chin diagonal ear tall isofront isoside isorot blades roll shrug',
 'roll shrug blades cross angel rotator slide pendulum circle float wall row wing',
 'twist extend cat seatside door chest arch rib belly openbook angel wall table',
 'wrist backhand fan piano rotate wrists curl loop prayer wall rotator cross',
 'tilt cat twist extend seatside bow table arch openbook fold side plank',
 'hipside hipback seated tilt hip four stand squat rock kneeup balance kickback',
 'knee slideheel press stand squat wallbend kickback balance heel lunges ham quad calf hipside hipback',
 'heel seatheel ankle circles abc spread grip rock line balance calf soleus toe'
 ],[
 'march tap dig vstep heelwalk walk kneelift kickback heel skate stride reachstep',
 'punch speed row pull wall throw high drive swing palm reachstep clap',
 'wall plank punch push swing palm clap high marchwall reachstep throw row',
 'punch speed high wall row throw drive pull swing palm clap ski',
 'plank palm marchwall kneelift bow squat drive down punch high ski skate',
 'march squat lunges skate stand adductor kickback hipside hipback kneelift down vstep',
 'squat stand lunges march tap vstep kneelift down kickback skate dig front',
 'heel march tap vstep walk dig reachstep heelwalk ski skate clap kickback'
 ]];
 const cells=columns.map(col=>col.map(row=>row.split(' ').map(id=>{
   if(!movements.has(id))throw Error('Unbekannte Übung '+id);
   return movements.get(id);
 })));
 // ---- Erweiterung V2: weitere Bewegungen. Format: Arten Regionen id pose Name|Anleitung
 // Arten: D Dehnen, Y Yoga, E Entspannung, P Physio, H HIIT. Regionen: Ziffern 0–7 wie Training.zones.
 const more=`
D 01 nkreis neckcircle Nackenkreise halb|Kinn zur Brust, Kopf im Halbkreis von Ohr zu Ohr rollen. Nie nach hinten kippen.
D 01 nhand neck Hand zieht den Kopf|Eine Hand auf das Gegenohr legen, nur das Gewicht der Hand nutzen. Seite wechseln.
D 01 levator neck Schulterblatt-Heber lösen|Nase zur Achsel drehen, Kopf mit leichtem Handgewicht beugen. Wechseln.
D 01 trap2 shrug Trapez mit Gegenhalt|Eine Hand hält die Stuhlkante, Kopf zur anderen Seite neigen. Kiefer locker.
D 01 skal turn Seitliche Halsmuskeln|Kopf leicht drehen, Kinn zur Schulter, Brustbein bleibt oben. Sanft halten.
D 02 occip nod Hinterhaupt entlasten|Kinn nach unten, Nacken lang machen und atmen. Hände bleiben locker.
D 01 sternal chin Kinn zurück mit Neigung|Kinn waagrecht zurückschieben und leicht zur Seite neigen. Seite wechseln.
D 012 cross2 open Schulter quer im Stand|Arm quer vor die Brust, mit der anderen Hand am Ellbogen halten. Wechseln.
D 0123 sleeper hug Hintere Schulter dehnen|Oberarm quer, Hand fasst den Ellbogen und führt ihn behutsam zur Gegenseite.
D 123 doorlow angel Türrahmen tief|Unterarm auf Schulterhöhe an den Rahmen, einen kleinen Schritt vorwärts.
D 123 towel band Handtuch-Schulterdehnung|Handtuch mit beiden Händen halten, über den Kopf und wieder zurück führen.
D 013 revpray prayer Umgekehrte Gebetshaltung|Handflächen hinter dem Rücken zusammen, Ellbogen sanft nach hinten ziehen.
D 013 cowarms triceps Kuhgesicht-Arme|Eine Hand von oben, eine von unten zum Rücken, Finger finden sich. Wechseln.
D 012 bigcircle armcircle Grosse Armkreise|Arme seitlich heben und in kontrollierten Kreisen nach hinten bewegen.
D 123 pecpost chest Brustmuskel am Pfosten|Unterarm an Pfosten oder Wand, Brust von dort wegdrehen. Wechseln.
D 24 lats side Seitlicher Rückenmuskel|Mit einer Hand an festem Halt weit zur Seite lehnen, die Flanke wird lang.
D 24 ribs raise Rippen weiten|Arme seitlich heben, tief in die Flanken einatmen, mit dem Ausatmen senken.
D 24 camelst chest Offene Brust im Stehen|Hände in die Nierengegend, Brustbein leicht heben, Blick nach vorn.
D 24 cobra2 cobra Kobra|Auf dem Bauch, Hände unter die Schultern, Brust sanft anheben, Nacken lang.
D 24 sphinx2 sphinx Sphinx|Auf den Unterarmen aufstützen, Brustbein heben, Schultern weg von den Ohren.
D 24 fish lie Offene Brust liegend|Auf dem Rücken, Arme zur Seite öffnen, Handflächen nach oben und atmen.
D 3 forearm wrist Unterarm auf dem Tisch|Handfläche auf die Tischkante, Finger zeigen zum Körper, Gewicht sanft zurück.
D 3 tendon fingers Fingersehnen gleiten|Finger der Reihe nach strecken und beugen, vom Faustschluss zur offenen Hand.
D 3 thumbs fingers Daumen dehnen|Daumen mit der anderen Hand sanft zur Handfläche ziehen und lösen. Wechseln.
D 3 bicep2 chest Bizeps an der Wand|Handfläche an die Wand, Körper von dort wegdrehen. Schulter bleibt unten.
D 3 radial wrist Unterarmseite dehnen|Arm gestreckt, Hand nach unten ziehen, Daumenseite nach vorn. Wechseln.
D 3 tritowel triceps Trizeps mit Handtuch|Handtuch hinter dem Rücken halten, obere Hand zieht sanft nach oben. Wechseln.
D 3 forestroke fingers Unterarm ausstreichen|Mit dem Daumen den Unterarm vom Handgelenk zum Ellbogen ausstreichen. Wechseln.
D 45 childwide child Kind mit weiten Knien|Knie weit öffnen, Gesäss zu den Fersen, Arme lang nach vorn und atmen.
D 45 thread cat Faden durch die Nadel|Im Vierfüsslerstand einen Arm unter dem Körper durchführen, Schulter sinkt.
D 467 ragdoll fold Ragdoll-Vorbeuge|Knie weich, oberen Körper hängen lassen, Kopf schwer. Langsam aufrollen.
D 4 twist2 twist Sitzdrehung mit Griff|Mit der Hand an der Stuhllehne aufrichten und drehen, Blick über die Schulter.
D 4 sidewall side Seitbeuge an der Wand|Seitlich zur Wand, Arm über den Kopf, Hüfte sanft zur Wand schieben.
D 45 knee2chest leg Knie zur Brust liegend|Auf dem Rücken ein Knie zur Brust ziehen, das andere Bein bleibt lang. Wechseln.
D 45 pigeon2 pigeon Taube|Ein Schienbein quer vor dem Körper, Oberkörper sinkt vor. Wechseln.
D 5 happyb happy Glückliches Baby|Auf dem Rücken, Füsse greifen, Knie zu den Achseln, Kreuzbein bleibt am Boden.
D 56 squat2 sumo Tiefe Hocke|Füsse weit, Knie nach aussen, Hände im Gebet vor der Brust, Gesäss sinkt.
D 5 lizard lunge Echse|Tiefer Ausfallschritt, Hände innen neben dem vorderen Fuss, Hüfte sinkt.
D 56 cossack sidelunge Kosakenstretch|Weiter Stand, zur Seite in die Hocke sinken, das andere Bein bleibt gestreckt.
D 56 supine4 leg Liegende Vier|Auf dem Rücken, Knöchel quer auf das Knie, Bein zur Brust ziehen. Wechseln.
D 567 hamstand hinge Beinrückseite im Stand|Ferse auf eine Stufe, Rücken lang, aus der Hüfte nach vorn neigen. Wechseln.
D 67 hamwall legsup Beine an der Wand|Rücken am Boden, Beine hochlegen und locker an die Wand lehnen.
D 67 quad2 quad Oberschenkel mit Halt|Fuss zum Gesäss ziehen, Knie zeigen nach unten, Becken aufrichten. Wechseln.
D 56 itb side Äussere Oberschenkelkante|Ein Bein hinter das andere kreuzen, Hüfte seitlich schieben. Wechseln.
D 67 popl ham Kniekehle ausstreichen|Im Sitzen Bein strecken, Ferse auf dem Boden, aufrecht nach vorn neigen.
D 67 plantar calf Fusssohle an der Wand|Ballen an die Wand, Ferse am Boden, Knie leicht nach vorn schieben. Wechseln.
D 67 achilles calf Achillessehne tief|Knie leicht gebeugt, Ferse am Boden, Gewicht nach vorn verlagern. Wechseln.
D 7 toeslide ankle Zehenrücken am Boden|Im Kniestand Zehen aufstellen, dann Rist auf den Boden und sanft zurücksitzen.
D 7 rollbl ankle Sprunggelenk liegend kreisen|Auf dem Rücken den Fuss langsam in grossen Kreisen bewegen. Richtung wechseln.
D 67 heelsit squat Fersensitz|Im Kniestand auf die Fersen sinken, Hände auf die Oberschenkel, Atem in den Bauch.
D 7 toefan ankle Zehen spreizen und strecken|Zehen weit auseinander, dann lang machen, dann zusammenziehen. Wechseln.
D 57 hip2 lunge Hüftbeuger mit hohem Arm|Ausfallschritt, Arm der Standbeinseite hoch, leicht zur Seite lehnen.
Y 0123 ynkreis neckcircle Halbkreis-Atem für den Nacken|Mit dem Atem den Kopf in halben Kreisen wiegen, das Kinn bleibt tief.
Y 012 ygiraffe neck Giraffenhals|Aufrecht sitzen, Scheitel nach oben, Kopf lang zur Seite neigen. Wechseln.
Y 013 ycow hug Kuhgesicht-Arme im Yoga|Arme hinter dem Rücken verbinden, Brustbein heben, ruhig atmen.
Y 012 yeagle hug Adlerarme mit Nackenlösung|Arme kreuzen, Ellbogen heben, Kopf lang; zwischen den Handflächen atmen.
Y 0123 ysalute prayer Gebet mit Atem|Hände vor der Brust, mit jedem Atemzug die Ellbogen heben und senken.
Y 012 ywing raise Himmelsöffnung|Arme seitlich über den Kopf, Handflächen treffen sich, Schultern sinken.
Y 234 ycamel chest Halbes Kamel|Im Kniestand Hände ans Kreuz, Brust sanft heben, Nacken lang.
Y 234 ycobra cobra Kobra im Fluss|Auf dem Bauch die Brust mit der Einatmung heben, mit der Ausatmung senken.
Y 124 ysphinx sphinx Sphinx-Atem|Auf den Unterarmen, Brust heben, drei tiefe Atemzüge in die Rippen.
Y 134 ycatcow cat Katze-Kuh im Fluss|Im Vierfüsslerstand den Rücken im Atemrhythmus runden und senken.
Y 245 ythread cat Faden durch die Nadel im Yoga|Arm unter dem Körper durchführen, Schulter und Ohr am Boden, atmen.
Y 45 ychild child Kind mit langen Armen|Gesäss zu den Fersen, Arme lang nach vorn, Stirn am Boden, atmen.
Y 456 yfold fold Hängende Vorbeuge|Füsse hüftbreit, Knie weich, oberen Körper hängen lassen. Langsam aufrollen.
Y 45 ytwist twistlie Liegende Drehung im Yoga|Rücken am Boden, Knie zur Seite sinken lassen, Blick zur Gegenseite.
Y 015 yhappy happy Glückliches Baby im Yoga|Auf dem Rücken, Füsse greifen, sanft schaukeln.
Y 045 ypigeon pigeon Taube im Fluss|Ein Schienbein quer, Oberkörper sinkt vor, tief atmen. Wechseln.
Y 567 ygoddess2 sumo Göttin im Stand|Weite Hocke, Knie nach aussen, Arme zeigen zur Decke.
Y 56 ylizard lunge Tiefer Ausfallschritt im Yoga|Hinteres Knie am Boden, Hüfte sinkt, Brust bleibt offen. Wechseln.
Y 567 ychairflow chair Stuhl mit Armheben|Hocke wie auf einem Stuhl, Arme mit der Einatmung heben.
Y 567 ywarrior3 warrior2 Krieger-Fluss|Von Krieger I in Krieger II wechseln, im Atemtakt.
Y 56 ycrescent lunge Mondsichel|Ausfallschritt, Arme über den Kopf, Hüfte sinkt, Brust bleibt offen. Wechseln.
Y 567 ytriangle2 side Dreieck mit Stütze|Beine weit, Oberkörper zur Seite, Hand ans Schienbein, Arm zur Decke.
Y 67 ypyramid2 fold Pyramide im Fluss|Ein Fuss vor, Oberkörper aus der Hüfte nach vorn, Rücken lang. Wechseln.
Y 67 yhalfsplit ham Halber Spagat|Bein nach vorn gestreckt, Zehen zurück, aufrecht nach vorn neigen. Wechseln.
Y 67 ylegsup legsup Beine hoch an der Wand|Auf dem Rücken, Beine locker hoch, Atemzüge zählen.
Y 67 yeaglelegs tree Adlerbeine|Ein Bein um das andere schlingen, leicht in die Hocke sinken. Wechseln.
Y 67 yheelsit squat Fersensitz im Yoga|Im Kniestand auf die Fersen sinken, Zehen aufgestellt.
Y 07 ytoe ankle Zehenstand mit Atem|Auf die Zehen heben, kurz halten, absenken.
Y 07 yhero squat Held-Haltung|Zwischen den Fersen sitzen, Hände auf die Knie, aufrecht atmen.
Y 234 yboat leg Boot|Auf dem Gesäss balancieren, Beine heben, Brust bleibt offen, atmen.
Y 45 ybridge bridge Brücke|Füsse hüftbreit, Becken heben, Schultern unten, Nacken lang. Langsam absenken.
Y 234 yside sideplank Seitstütz im Yoga|Auf einer Hand, Hüfte lang gestreckt, Blick geradeaus. Wechseln.
Y 23 yfish lie Fisch|Auf dem Rücken, Brustbein heben, Arme neben dem Körper, atmen.
Y 013 ychin chin Kinn-Mudra|Kinn sanft zur Brust senken, Nackenrückseite lang, drei Atemzüge.
Y 13 yfingers fingers Fingerflow|Finger sanft öffnen und schliessen, im Atemrhythmus wechseln.
Y 013 ybird raise Arme wie Flügel|Arme seitlich öffnen und wieder umarmen, im Atemfluss.
Y 7 ytree tree Baum mit Fussarbeit|Aufrecht auf einem Bein, Zehen am Boden spreizen, Blick fixieren. Wechseln.
E 013 eeyes eyes Augen entspannen|Blick weich, langsam rechts, links, oben, unten wandern lassen, dann schliessen.
E 013 epalm palming Augen wärmen|Hände reiben und sanft auf die geschlossenen Augen legen. Dunkelheit spüren.
E 013 ejaw2 jaw Kiefer gähnen|Mund sanft öffnen, Gähnen zulassen, Kiefer locker hängen.
E 013 etemple temple Schläfen kreisen|Mit den Fingerspitzen sanft an den Schläfen kreisen, Atem ruhig.
E 01 eneck neck Nacken wiegen|Kopf wie auf Wasser leicht von einer Seite zur anderen wiegen.
E 012 enod nod Kopfgewicht spüren|Kinn leicht sinken lassen, das Gewicht des Kopfes spüren, atmen.
E 012 eshoulder shrug Schultern fallen lassen|Schultern hoch, mit dem Seufzen fallen lassen. Dreimal wiederholen.
E 0123 eshake shake Arme ausschütteln|Arme und Hände locker ausschütteln, Schultern lösen.
E 0123 earmwave raise Armwellen im Atem|Arme langsam wie Wellen heben und senken.
E 0123 ehug hug Selbstumarmung halten|Arme um sich legen, Atem in den Rücken, drei Atemzüge.
E 234 echestb breath Brustatem|Hände auf das Brustbein, Atem in die Hände.
E 245 ebelly sitbreath Bauchatem mit Hand|Hand auf den Bauch, der Atem hebt und senkt sie.
E 245 ebox breath Box-Atmung|Vier zählen ein, vier halten, vier aus, vier halten.
E 245 e478 breath 4-7-8-Atmung|Vier ein, sieben halten, acht ausatmen. Dreimal wiederholen.
E 245 esighs breath Seufzer-Atem|Tief einatmen, lang seufzend ausatmen, Schultern sinken.
E 03 ehands prayer Hände wärmen und auflegen|Hände aneinander reiben und auf Augen oder Bauch legen.
E 03 efingershake shake Finger ausschütteln|Handgelenke locker, Finger schnell ausschütteln, dann ruhen.
E 13 ewristshake wrist Handgelenk lösen|Handgelenke langsam kreisen, Finger bleiben weich.
E 13 eheavy2 sitbreath Schwere Hände|Arme hängen lassen, Schwere in den Fingern spüren.
E 245 ecatcow sitcat Sanfte Katze im Sitzen|Rücken langsam runden und aufrichten, der Atem führt.
E 4567 etwist2 twist Sanfte Drehung|Sitzend langsam eindrehen, mit der Ausatmung tiefer, Blick folgt.
E 4567 ebody lie Körperreise liegend|Auf dem Rücken, Aufmerksamkeit von den Füssen bis zum Kopf wandern lassen.
E 4567 echild child Ruhehaltung Kind|Stirn zum Boden, Arme neben dem Körper, Rücken weich.
E 24 ebreathback table Rücken atmen|Im Vierfüsslerstand in den Rücken atmen, Rippen weiten.
E 4567 ehipsway sway Becken wiegen|Becken langsam wie in einer Schaukel nach rechts und links bewegen.
E 567 eknee twistlie Knie wiegen liegend|Auf dem Rücken, Knie zusammen, sanft nach links und rechts sinken lassen.
E 567 elegsup legsup Beine hoch und ruhen|Beine an die Wand legen, Becken entspannen, atmen.
E 67 ekneesoft knee Knie lockern|Knie weich, leicht federn, Gelenke lösen.
E 67 eheel heel Gewicht rollen|Von den Fersen auf die Zehen rollen und zurück, langsam.
E 67 eankle2 ankle Füsse kreisen lassen|Im Sitzen die Füsse locker kreisen lassen, Zehen weich.
E 67 efoot heel Fussmassage mit Ball|Ball unter der Fusssohle rollen, Druck sanft.
E 67 etoes ankle Zehen spielen|Zehen heben, spreizen, senken, ruhig atmen.
E 4567 ebridge2 hiplift Becken sanft heben|Auf dem Rücken, Becken locker heben, wieder sinken lassen, Atem frei.
P 0123 pchinfloor chin Kinn-Rückzug liegend|Auf dem Rücken, Kinn zum Hals ziehen, Hinterkopf schwer, halten.
P 012 pneckiso temple Isometrie seitlich|Hand an die Schläfe, sanft gegendrücken ohne Bewegung, lösen. Wechseln.
P 012 pscapset scapula Schulterblatt-Aktivierung|Schulterblätter nach hinten unten führen, kurz halten, lösen.
P 012 pwallangel wallangel Wand-Engel langsam|Rücken an der Wand, die Arme gleiten hoch und runter, Kontakt halten.
P 0123 pexrot exrot Aussenrotation|Ellbogen am Körper, Unterarme nach aussen drehen, langsam zurück.
P 0123 pband band Band auseinanderziehen|Band auf Brusthöhe halten, Arme seitlich öffnen, Schulterblätter sammeln.
P 0123 prow row Rudern mit Band|Band einhängen, Ellbogen an den Körper ziehen, langsam zurück.
P 012 ppress press Schulterdrücken|Hände auf Schulterhöhe, kontrolliert nach oben strecken, langsam senken.
P 013 psidearm armcircle Arm-Mobilisation|Arme sanft kreisen, den Bewegungsradius langsam vergrössern.
P 123 pwallpush wall Wandstütz langsam|Hände an der Wand, Ellbogen beugen und strecken, Rumpf stabil.
P 013 pgrip fingers Finger-Kraft|Faust bilden, Finger öffnen und spreizen, im Rhythmus.
P 03 pwrist2 wrist Handgelenk-Beuger|Unterarm aufgelegt, Hand langsam heben und senken.
P 03 pcurl2 curl Ellbogenbeugen|Arme locker, Hände zu den Schultern führen, langsam senken.
P 123 ptwist3 wrist Unterarmdrehen|Ellbogen am Körper, Handflächen nach oben und unten drehen.
P 234 pbird bird Bird-Dog|Im Vierfüsslerstand gegengleich Arm und Bein strecken, Rücken ruhig.
P 234 pdead bug Dead Bug|Auf dem Rücken gegengleich Arm und Bein senken, Rücken bleibt am Boden.
P 45 pbridge bridge Becken heben|Füsse aufgestellt, Becken heben, Schultern unten, langsam senken.
P 45 pplank plank Unterarmstütz|Unterarme am Boden, Körper in einer Linie, ruhig atmen.
P 45 psideplank sideplank Seitstütz mit Knie|Auf dem Unterarm, Knie am Boden, Hüfte hoch. Wechseln.
P 45 pcatcow cat Katze-Kuh|Im Vierfüsslerstand die Wirbelsäule im Atem runden und strecken.
P 45 pthread cat Rückenrotation|Im Vierfüsslerstand eine Hand hinter den Kopf, Ellbogen zur Decke drehen.
P 45 pclam clam Muschel|Seitlich liegen, Knie gebeugt, oberes Knie öffnen und schliessen.
P 45 plegabd abduct Beinabspreizen|Stehend ein Bein seitlich anheben, der Rumpf bleibt gerade. Wechseln.
P 45 phipext hipback Beinstreckung hinten|Beine hüftbreit, Bein nach hinten, Becken bleibt ruhig. Wechseln.
P 45 pplanktap planktap Plank mit Schulter-Tipps|Im Hochstütz, abwechselnd eine Hand an die gegenüberliegende Schulter tippen, Hüfte ruhig.
H 45 hplanktap planktap Plank-Schulter-Tipps schnell|Hochstütz, zügig abwechselnd die Schulter berühren, Füsse weit für mehr Stabilität.
P 45 pplankleg plankleg Plank mit Beinheben|Im Unterarmstütz abwechselnd ein Bein strecken und anheben, Becken bleibt unten.
H 45 hplankleg plankleg Plank-Beinheben dynamisch|Im Stütz abwechselnd Bein heben, Gesäss fest, Rumpf spannen.
PH 45 pfplank fplank Hoher Stütz halten|Arme gestreckt, Körper eine Linie von Kopf bis Ferse, Bauch fest.
PY 45 prevplank revplank Rückwärts-Plank|Hände hinter dem Gesäss, Brust offen, Hüfte heben bis der Körper eine Linie bildet.
PY 5 pbridge1 bridge1 Einbeinige Brücke|Ein Bein gestreckt anheben, mit dem anderen das Becken heben und senken. Seite wechseln.
PH 5 pbridgemarch bridgemarch Brücke mit Marsch|Becken oben halten, abwechselnd ein Knie zur Brust ziehen.
H 5 hbridge1 bridge1 Hüftheber einbeinig|Bein strecken, Becken kräftig hochdrücken, Gesäss anspannen. Seite wechseln.
PH 5 pdonkey donkey Eselkick|Im Vierfüsslerstand ein Knie zur Decke drücken, Fuss flach, Rücken stabil. Seite wechseln.
H 5 hdonkey donkey Eselkick schnell|Knie nach oben stossen, Hüfte bleibt gerade, danach Seite wechseln.
PY 45 psuperman superman Superman|Bauchlage, Arme und Beine gleichzeitig leicht anheben, Nacken lang halten.
H 4 hsuperman superman Superman-Pulse|Bauchlage, kleine Hebebewegungen mit Armen und Beinen, Blick zum Boden.
PH 4 pcrunch crunch Crunch|Rückenlage, Schulterblätter vom Boden lösen, Kinn locker, langsam senken.
H 4 hcrunch crunch Crunch zügig|Rückenlage, Oberkörper kurz anheben, Bauch bleibt fest.
P 4567 psit sit Aufstehen und setzen|Vom Stuhl aufstehen und langsam setzen, Knie über den Füssen.
P 456 pstep step Step-Up|Auf eine Stufe steigen, Knie bleibt über dem Fuss, langsam absteigen.
P 567 pwallsit wallsit Wandsitzen|Rücken an der Wand, Knie 90 Grad, Atem ruhig. Zeit halten.
P 567 pquadset knee Quadrizeps anspannen|Bein gestreckt auf der Unterlage, Oberschenkel anspannen, halten.
P 67 pslr leg Gestrecktes Bein heben|Auf dem Rücken ein Bein gestreckt anheben, langsam senken. Wechseln.
P 67 pminis squat Mini-Kniebeuge|Hüftbreit, Knie über den Zehen, nur leicht beugen, aufrichten.
P 67 pheelslide heelpull Fersengleiten|Auf dem Rücken die Ferse zum Gesäss gleiten lassen und zurück.
P 67 pbalance single Einbeinstand|Auf einem Bein, leichte Handstütze, Blick geradeaus. Wechseln.
P 67 pcalfr heel Wadenheben|Aufrecht auf die Zehen heben, langsam senken.
P 67 ptoeraise ankle Zehen heben|Ferse am Boden, Zehen heben, langsam senken.
P 67 pankleband ankle Fussband-Übung|Mit Band den Fuss nach innen und aussen drehen, langsam.
P 7 ptandem walk Fersen-Zehen-Gang|Fuss vor Fuss setzen, Blick geradeaus, mit Halt wenn nötig.
P 67 phamcurl quad Beinbeuger im Stand|Am Stuhl festhalten, Ferse zum Gesäss führen, langsam senken. Wechseln.
H 0123 hjog march Leichtes Joggen am Platz|Ruhiger Kopf, Knie locker heben, Arme mitschwingen.
H 0123 hshuffle skate Shuffle|Seitlich kleine schnelle Schritte, Kopf ruhig, Blick geradeaus.
H 0123 hbox boxing Schattenboxen schnell|Schnelle gerade Schläge, Kopf bleibt ruhig, Atem fliessen lassen.
H 0123 hjacks jacks Hampelmann|Arme und Beine öffnen und schliessen, locker landen.
H 0123 hjump jump Strecksprung|Aus der Hocke aufspringen, Arme hoch, weich landen.
H 012 hsprint sprint Sprint am Platz|Kurze schnelle Schritte, Arme aktiv, Rumpf stabil.
H 0123 hpunch2 boxing Gerade Schläge|Abwechselnd kräftig nach vorn schlagen, Schultern entspannt.
H 0123 hpress2 press Schulterdrücken schnell|Arme schnell nach oben strecken und wieder zu den Schultern führen.
H 0123 harmcircle armcircle Armkreise schnell|Arme gestreckt kreisen, Schultern tief, Kreise kontrollieren.
H 013 hshake shake Hände schütteln|Arme locker schütteln, Spannung lösen, Atem ruhig.
H 1345 hbear bear Bärengang|Im Vierfüsslerstand Knie knapp über dem Boden, abwechselnd Hand und Fuss.
H 134 hclimb climb Bergsteiger|Im Stütz Knie abwechselnd zur Brust ziehen, Rumpf stabil.
H 024 hinch inch Inchworm|Aus dem Stand nach vorn laufen bis zum Stütz und zurück gehen.
H 024 hburpee burpee Burpee|Hocke, Stütz, Sprung. Tempo anpassen, Rücken lang.
H 234 hplankjack plank Plank-Jacks|Im Stütz die Füsse öffnen und schliessen, Rumpf ruhig.
H 4567 hpush push Liegestütze|Im Stütz Ellbogen beugen und strecken, Körper in einer Linie.
H 4567 hskater skate Skater|Seitlich springen, Gewicht auf ein Bein, locker landen.
H 45 hlunge lunge Wechselschritt|Im Ausfallschritt wechseln, Knie bleiben über den Füssen.
H 45 hsumo sumo Sumo-Kniebeuge|Weiter Stand, tief sinken, Knie nach aussen, kraftvoll aufstehen.
H 4567 hsidelunge sidelunge Seitliche Ausfallschritte|Weit nach rechts oder links in die Hocke, zurück zur Mitte.
H 4567 hsquat squat Kniebeugen schnell|Gesäss nach hinten, Brust offen, zügig aufstehen.
H 4567 hjumpsquat drop Sprung-Kniebeuge|Aus der Hocke hochspringen, weich landen.
H 567 hhigh march Hohe Knie|Knie bis zur Hüfthöhe, aufrecht, Arme aktiv.
H 567 hkicks quad Fersenkicks|Fersen zum Gesäss ziehen, Rumpf aufrecht, locker bleiben.
H 567 hstep step Step-Ups schnell|Abwechselnd auf eine Stufe steigen, Hüfte stabil.
H 567 hbounce march Federn auf den Zehen|Auf den Fussballen federn, Knie weich, Tempo steigern.
H 67 hheel heel Fersen heben schnell|Schnell auf die Zehen und zurück, Knie locker.
H 67 hrope jump Seilspringen ohne Seil|Kleine Sprünge, Arme kreisen leicht, Fussspitzen leicht.
H 67 hlateral lateral Seitliche Schritte|Zwei grosse Schritte zur Seite und zurück, Füsse leicht.
`;
 const TYPE_INDEX={D:0,Y:1,E:2,P:3,H:4};
 for(const line of more.trim().split('\n')){
   const [head,note]=line.split('|'),[types,zones,id,pose,...words]=head.split(' ');
   if(movements.has(id))throw Error('Doppelte Übung '+id);
   const e={id,pose,name:words.join(' '),note};
   movements.set(id,e);
   for(const t of types)for(const z of zones)cells[TYPE_INDEX[t]][+z].push(e);
 }
 // Hauptregion jeder Bewegung: dort, wo sie am häufigsten vorkommt (bei Gleichstand die obere).
 const seen=new Map();
 cells.forEach(col=>col.forEach((row,z)=>row.forEach(e=>{const c=seen.get(e.id)||Array(8).fill(0);c[z]++;seen.set(e.id,c)})));
 for(const [id,c] of seen)movements.get(id).zone=c.indexOf(Math.max(...c));
 return {cells,movements};
})();
