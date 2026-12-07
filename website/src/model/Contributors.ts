import { Contributor } from "./Contributor";

export class Contributors {
    public static GetContributorByName(name: string | undefined): Contributor | undefined {
        return Object.values(Contributors).find(c => c.name == name) as Contributor;
    }

    public static Issung = new Contributor('Issung', 'https://x.com/IssunGee');
    public static Rikineko = new Contributor('rikineko');
    public static NateTool = new Contributor('Nathan Tool', 'https://www.reddit.com/u/NateTool/');
    public static Typedesigns = new Contributor('Typedesigns', 'https://x.com/typedesigns_');
    public static TravisTouchdown = new Contributor('Travis Touchdown', 'https://x.com/TravisTchDown');
    public static VibiLeFleu = new Contributor('VibiLeFleu', 'https://x.com/VibiLeFleu');
    public static Sebita = new Contributor('Sebita', 'https://x.com/Sebitaowo');
    public static ItzCookieX = new Contributor('ItzCookieX', 'https://x.com/chocomuku');
    public static Psiences = new Contributor('psiences', 'https://x.com/psiences');
    public static FenixF = new Contributor('Fenix F', 'https://x.com/_Fenix_F_');
    public static Zwish343 = new Contributor('Zwish343', 'https://x.com/zwish343');
    public static Zeroman95 = new Contributor('Zeroman95', 'https://backloggery.com/Zeroman95BL');
    public static Atat111111 = new Contributor('atat111111'); // Brother of Zeroman95. Uploaded by Zeroman95.
    public static Oddworld2001= new Contributor('Oddworld-2001');
    public static SqueezedDog = new Contributor('Squeezed Dog', 'https://squeezed-dog-interactive.itch.io/');
    public static NBForever = new Contributor('N & B Forever'); // Uploaded by Squeezed Dog
    public static DrinkMoreWater = new Contributor('Drink More Water!'); // Uploaded by Squeezed Dog
    public static Ps2RomsFree = new Contributor('ps2romsfree', 'https://x.com/ps2romsfree');
    public static Sharpyroos = new Contributor('Sharpyroos'); // Uploaded by Squeezed Dog
    public static Cajas = new Contributor('Cajas');
    public static VideoGameKing = new Contributor('Video_Game_King');
    public static RyutoSetsujin = new Contributor('Ryuto Setsujin', 'https://bsky.app/profile/ryuto.quizmagic.academy');
    public static Pm41224 = new Contributor('pm41224');
    public static Loafhouse = new Contributor('loafhouse');
    public static Mkca = new Contributor('MKCA', 'https://github.com/MKCAMK');
    public static ShawnS = new Contributor('ShawnS', 'https://x.com/ShawnS52');
    public static ZupaPat785 = new Contributor('ZupaPat785');
    public static Jtduckman = new Contributor('jtduckman', 'https://bsky.app/profile/jtduckman.bsky.social');
    public static Everdred = new Contributor('Everdred');
    public static TotallyNotMichael = new Contributor('TotallyNotMichael');
    public static Marc = new Contributor('Marc');
    public static LanceBoyle = new Contributor('LanceBoyle');
    public static Grounder = new Contributor('Grounder');
    public static TheZulaPatrolFan2005 = new Contributor('TheZulaPatrolFan2005');
    public static Gio00 = new Contributor('Gio00');
    public static BattleCrusher135 = new Contributor('BattleCrusher135');
    public static PressAnyKeyToContinue = new Contributor('Press any key to continue...', 'https://youtube.com/@PAKTC');
    public static BlackFlagSolutions = new Contributor('BlackFlagSolutions', 'https://x.com/BlackFlagSolut');
    public static Valzentia = new Contributor('Valzentia', 'https://youtube.com/@Valzentia');
    public static JonnyPaes = new Contributor('JonnyPaes', 'https://www.youtube.com/@JonnyPaes');
    public static Topaz95 = new Contributor('Topaz95');
    public static Tech = new Contributor('tech', 'https://github.com/techwritescode');
    public static Gdx = new Contributor('GDX', 'https://x.com/GDX_SM');
    public static _00TECDEC = new Contributor('00TECDEC');
    public static Vi7ual = new Contributor('vi7ual');
    public static Demoman = new Contributor('Demoman');
    public static SpacePrincess = new Contributor('SpacePrincess', 'https://bsky.app/profile/spacefluttershy.bsky.social');
    public static JackDraco = new Contributor('Jack_Draco');
    public static Valerio = new Contributor('Valerio');
    public static Spacething7474 = new Contributor('Spacething7474', 'https://www.youtube.com/@Spacething7474');
    public static Stout = new Contributor('★stout☆');
    public static Justheretocontribute = new Contributor('justheretocontribute');
    public static Teddyvlk = new Contributor('TEddyVLK');
    public static Thinkabout42 = new Contributor('thinkabout42');
    public static Galuade = new Contributor('Galuade');
    public static MaxBo = new Contributor('Max Bo', 'https://maxbo.me');
    public static FelipePlayzYT = new Contributor('FelipePlayzYT');
    public static TheY = new Contributor('TheY', 'https://steamcommunity.com/profiles/76561199229184552');
    public static Billytheman77 = new Contributor('billytheman72');
    public static Kickety = new Contributor('Kickety!');
    public static Iv4o59 = new Contributor('Iv4o59');
    public static Lumanare = new Contributor('Lumanare');
    public static RGNK = new Contributor('RGNK');
    public static Retrorulz = new Contributor('Retrorulz');
    public static FigureFarter = new Contributor('FigureFarter');
    public static TightTeddy = new Contributor('Tight Teddy');
}

export const ContributorCount = Object.values(Contributors).length;