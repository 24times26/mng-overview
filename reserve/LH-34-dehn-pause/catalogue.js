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
 return {cells,movements};
})();
