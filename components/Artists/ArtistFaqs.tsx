import { Collapse } from "antd";
const Panel = Collapse.Panel;

const ArtistFaqs = () => {
  const items = [
    {
      key: "1",
      label:
        "Welcome! You're officially in! Here's some info on what's next and what to expect.",
      children: (
        <p>
          Once your music is uploaded and approved, it&apos;s tagged with over
          200 unique attributes including genre, mood, instrumentation, themes,
          bpm, key, and more.
          <br />
          Our creative team listens to new music and adds to our Curated
          Playlist page. Your music becomes live in the player and is searchable
          by clients as well as our creative music supervisors and sales team.{" "}
          <br />
          We service briefs daily for all types of sync opportunities. Have an
          idea where you think your music is perfect for? Let us know!
          We&apos;re all ears.
        </p>
      ),
    },
    {
      key: "2",
      label: "What should I include on my Artist Info Page?",
      children: (
        <p>
          Please include a cover photo and a banner image. Keep in mind with the
          banner there will be text overlaid so a textural or simple color
          background image is ideal. Image specs are 353px x 353 px for
          profile/cover photo, 1440px x 448 px for banner, High Resolution.
          These images will appear on the front end so choose wisely. Color
          images are best.
          <br />
          <br />
          Please include a short one paragraph bio (think elevator pitch!)
          Please include your social media handles and website (if you have
          one). Keep us posted for any great artist bits we can use to promote
          you! Land a Spotify playlist add? Playing a really cool well known
          venue? Have a new music video? Let us know!
        </p>
      ),
    },
    {
      key: "3",
      label: "How do I unlock my Artist Info page?",
      children: (
        <p>
          Artist pages are locked once info is submitted, our team will review
          photos and bios before approving. Need it unlocked? Let us know.
        </p>
      ),
    },
    {
      key: "4",
      label: "I have co-writers or rights-holders, how do I invite them?",
      children: (
        <p>
          Under the Collaborators section, please invite ALL RIGHTS HOLDERS.
          Enter their name and email. It will invite them to your artist portal
          where they can review and accept the agreement. All parties must sign
          off before we can start working with your music. Please make sure they
          enter their Performing Rights information as they have it registered
          in ASCAP or BMI, etc.
        </p>
      ),
    },
    {
      key: "5",
      label:
        "I'm not registered with a PRO, do I need to? Will you register my tracks?",
      children: (
        <p>
          We do recommend signing up for a PRO (Performing Rights Organization)
          like ASCAP, BMI or SESAC if you&apos;re going to be licensing your music.
          If your music lands in something royalty bearing, it will receive
          writer and publishing royalties for it airing and you&apos;ll potentially
          be losing out on a good bit of revenue! We always recommend
          registering your music but you can do so in tandem with us ingesting
          your music and assets.
        </p>
      ),
    },
    {
      key: "6",
      label: "What&apos;s a CAE/IPI and do I really need it?",
      children: (
        <p>
          Yes! Think of it like your personal writer tracking number. It&apos;s
          unique and will allow you to receive writer royalties should your
          music land something bearing royalties like a tv show! You can find it
          by logging into your PRO account, it&apos;s 9 digits long (this is not your
          member ID number.)
        </p>
      ),
    },
    {
      key: "7",
      label: "Where do I list my publishing entity?",
      children: (
        <p>
          Under the Collaborators section, please list your publishing entity
          name as registered with your PRO. Each co-writer should have a
          publishing entity.
        </p>
      ),
    },

    {
      key: "8",
      label: "Do you take covers?",
      children: (
        <p>
          We do not accept covers or music with samples. You must own/control
          100% of your music.
        </p>
      ),
    },
    {
      key: "0",
      label: "What type of files are you looking for?",
      children: <p>44K WAV or AIFF are welcome.</p>,
    },
    {
      key: "10",
      label: "What type of music are you looking for?",
      children: (
        <p>
          We look for high quality, high production value, relevant sounds,
          universal lyrics and music written with sync in mind. Watch our
          newsletters for tips and tricks on how to increase your chances for
          sync and check out our blog post on the topic{" "}
          <a href="https://www.audiosocket.com/music-licensing-copyright/what-makes-great-music-for-sync-top-tips-for-songwriters">
            here
          </a>
          .
        </p>
      ),
    },
    {
      key: "11",
      label: "Can I work with other music licensing companies?",
      children: (
        <p>
          If you have a non-exclusive agreement with us, yes. While we are
          non-exclusive we do suggest you review other licensing companies
          pricing models as we have seen some recent companies offering all you
          can eat subscriptions at very low prices and that does not offer
          artists a sustainable career. We encourage you to do this research so
          that you&apos;re not competing with yourself. Clients do price shop and may
          find it cheaper somewhere else.
          <br />
          <br />
          Please note that we no longer accept or represent non-exclusive tracks
          that are also represented by Artlist, Soundstripe and any
          library/stock music platforms.
        </p>
      ),
    },
    {
      key: "12",
      label: "Should I include lyrics?",
      children: (
        <p>
          Yes, please provide your lyrics. Please make sure they&apos;re
          grammatically correct. Help us make you look good!
        </p>
      ),
    },
    {
      key: "13",
      label: "Can I submit explicit tracks?",
      children: (
        <p>
          Yes, but please mark them as explicit and please include a clean
          version. TV supervisors require this. Explicit doesn&apos;t have to be
          swearing, lyrical content can be as well. If you have questions, let
          us know.
        </p>
      ),
    },
    {
      key: "14",
      label: "Should I include stems or alternate versions?",
      children: (
        <p>
          We welcome this. We can nest your stems. Otherwise, please make sure
          they&apos;re available if we reach out. Average turnaround time on
          stem requests are typically an hour. Please name your stems
          appropriately.{" "}
          <i>Example: Song Name - Guitar - Stem, Song Name - Drums - Stem.</i>
        </p>
      ),
    },
    {
      key: "15",
      label: "When do you send payments?",
      children: (
        <p>
          We send payments biannually in February and August for non exclusive
          tracks, monthly for exclusive tracks. If you&apos;re interested in hearing
          more about our exclusive catalog, please let us know.
        </p>
      ),
    },
    {
      key: "16",
      label: "Will you pay my co-writers?",
      children: (
        <p>
          We offer payment to one payee per artist entity. That payee is
          responsible for paying splits. Apps like{" "}
          <a href="https://songsplits.com" target="_blank">
            Songsplits
          </a>
          ,{" "}
          <a href="https://www.jammber.com" target="_blank">
            Jammber
          </a>{" "}
          and{" "}
          <a href="https://goodsplits.app" target="_blank">
            Goodsplits
          </a>{" "}
          are good tools to manage royalty splits.
        </p>
      ),
    },
    {
      key: "17",
      label: "Where can I see my licensing stats?",
      children: (
        <p>
          We don&apos;t offer stats in our current iteration, but plan to in future
          versions.
        </p>
      ),
    },
    {
      key: "18",
      label: "Why have some tracks been rejected?",
      children: (
        <p>
          We&apos;re going to hold off on the tracks that have been rejected. We&apos;ve
          become more selective with what we take on, adding music in sounds our
          clients are asking for. You can check out some of our recent work if
          it&apos;s helpful to see the types of songs we&apos;re placing. We still have
          access to these tracks and they&apos;ll be available for our consultation
          if a client is specifically looking for this sound, however this won&apos;t
          be available in our public player. We appreciate you thinking of us!
        </p>
      ),
    },
  ];

  const onChange = (key: string | string[]) => {
    console.log(key);
  };

  const getPanelHeader = (title) => (
    <div style={{ width: '95%' }}>{title}</div>
  );

  return (
    <div className="generalContent artistFaq">
      <div className="fixed-container">
        <h1 className="gCHeading">Frequently Asked Questions</h1>
        <Collapse
          defaultActiveKey={["1"]}
          onChange={onChange}
          expandIconPosition={"end"}
          collapsible="header"
          size="large"
          accordion
        >
          {items.map((item) => (
            <Panel header={getPanelHeader(item.label)} 
              key={item.key}>
              {item.children}
            </Panel>
          ))}
        </Collapse>
      </div>
    </div>
  );
};

export default ArtistFaqs;
