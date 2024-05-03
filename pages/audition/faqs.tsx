import { Collapse } from 'antd';
import type { NextPage } from "next";
const Panel = Collapse.Panel;

const AuditionFaqs: NextPage = () => {
  const items = [
      {
          key: '1',
          label: "When will I know if you accept my audition or not?",
          children: <p>We&apos;ll get back to you within 90 days. We appreciate your patience: We want to give your music the good, hard listening it deserves.</p>,
      },
      {
          key: '2',
          label: "I'm an Audiosocket artist. Do I need to go through Auditions again?",
          children: <p>
              If you&apos;re an Audiosocket artist, please send us a link to your music to artists@audiosocket.com.
              We&apos;ve become more selective with what we take on, adding music in sounds our clients are asking for.
              You can check out some of our recent work if it&apos;s helpful to see the types of songs we&apos;re placing. We&apos;ll
              let you know our decision as soon as possible.
          </p>
      },
      {
          key: '3',
          label: "I'd like to submit more music. Do I have to wait for your reply?",
          children: <p>
              We ask that you only submit your best 4 tracks. If you create music in other genres or under another artist
              name, you can make a new submission for that artist. Please allow up to 90 days from your submission to add
              new music or wait for our reply.
          </p>,
      },
      {
          key: '4',
          label: "I have submitted music but haven't heard from you yet…",
          children: <p>
              We are working to review all auditions in a timely manner while we carefully review all music submitted to us.
              Note that some of our replies land on the spam folders.</p>,
      },
      {
          key: '5',
          label: "I've submitted music twice and have been rejected, even though it meets your most recent work. Will I be accepted?",
          children: <p>
              We truly appreciate your interest in working with us! As we work with the best indie musicians in the industry, our acceptance rate is very low. We like to offer the best quality to our clients, hence we not only review
              based on our current needs but also composing and songwriting quality. We welcome you to submit your best new tracks again!
          </p>
      },
      {
          key: '6',
          label: "What is Audiosocket known for?",
          children: <p>
              Audiosocket is an established and respected music licensing company known for offering one of the most diverse rosters,, with over 80,000 songs from more than 2000 artists across 200 genres. We are known for a high quality,
              curated pre-cleared roster and have earned a great reputation in the relationships with our artists.
          </p>
      },
      {
          key: '7',
          label: "What are Audiosocket&apos;s typical sync placements?",
          children: <p>
              We work with a large variety of clients. We offer licenses for that range from hobbyist home videos, social influencers, small businesses, indie films, up to TV advertisements, TV Series, Film trailers, games, brand partnerships and more. There are some big names within our client list,
              including HBO, Lionsgate, Hulu, Lexus, Amazon, Disney+ and Netflix; you can find our most recent placements here.
          </p>
      },
      {
          key: '8',
          label: "What's the deal?",
          children: <p>
              We offer a 75/25 deal. Audiosocket commissions 75% of the gross licensing fee and publishing royalties, but the composers keep 100% of the writer&apos;s share.
              If you&apos;re selected to be part of our premium catalog, we&apos;d offer an exclusive agreement with a 50/50 split. The exclusive agreement comes with additional benefits such as monthly payments, quarterly pitch updates and more.

          </p>
      },
      {
          key: '9',
          label: "Who retains the copyrights?",
          children: <p>
              Writers retain 100%.
          </p>
      },
      {
          key: '10',
          label: "My music has samples and I have signed licenses authorizing these. Can I submit these tracks to Audiosocket?",
          children: <p>
              Unfortunately we do not accept samples music or cover tracks.
          </p>
      },
      {
          key: '11',
          label: "I'd like to be considered for Audiosocket's exclusive catalog only. What's the best way to tell you this?",
          children: <p>
              Thank you for your interest in being part of ASX, our exclusive arm. There are no auditions for this but, if your music is accepted to Audiosocket, you can then let us know you&apos;d like to be considered for an ASX. This is a very small collection,
              meaning that your music needs to be truly next level! If this is the case and it meets our current needs, you&apos;ll likely be invited!</p>
      },
      {
          key: '12',
          label: "What else do you offer to Audiosocket artists?",
          children: <p>We invest a good bit in your music up front, from ingestion, tagging, playlisting, and marketing. We offer unique opportunities
              for our artists, from playlist curation on our website to social media marketing, from songwriting competitions to digital distribution.
              The list increases for exclusive artists but we work with everyone from our creative community
              from within, always aiming to make the most of your music!</p>
      },
      {
          key: '13',
          label: "Can I work with other music licensing companies?",
          children: <p>If you&apos;re offered a non-exclusive agreement, yes. While we are non-exclusive we do suggest you review other licensing
              companies pricing models as we have seen some recent companies offering all you can eat subscriptions at very low prices and that
              does not offer artists a sustainable career. We encourage you to do this research so that you&apos;re not competing with yourself.
              Clients do price shop and may find it cheaper somewhere else. Please note that we no longer accept or represent non-exclusive tracks that are also represented by Artlist or SoundStripe.</p>
      },
      {
          key: '14',
          label: "I'm not registered with a PRO, do I need to? Will you register my tracks?",
          children: <p>We do recommend signing up for a PRO (Performing Rights Organization) like ASCAP, BMI or SESAC if you&apos;re going to be
              licensing your music. If your music lands in something royalty bearing, it&apos;ll receive writer and publishing royalties for it
              airing and you&apos;ll potentially be losing out on a good bit of revenue. We recommend registering your music but you can do so
              in tandem with us ingesting your music and assets. </p>
      },
      {
          key: '15',
          label: "Do you need to administer my copyright on YouTube?",
          children: <p>We prefer to admin because we have auto whitelisting tech in place for the tracks we admin in YouTube Content ID.
              It&apos;s disruptive to our business when clients license music and receive claims from other companies. Unfortunately we are
              not currently accepting music with CID managed by 3rd parties. We can offer the same service and a 75/25 split your favor
              for CID, while keeping our clients happy.</p>
      }
  ]


  const onChange = (key: string | string[]) => {
    console.log(key);
  };

  return (
    <div className="generalContent">
      <div className="fixed-container">
        <h1 className="gCHeading">Frequently Asked Questions</h1>
        <Collapse
          defaultActiveKey={['1']} 
          onChange={onChange}
          expandIconPosition={'end'}
          collapsible="header"
          size='large'
          accordion
        >
          {items.map((item) => (
            <Panel header={item.label} key={item.key}>
              {item.children}
            </Panel>
          )) 
          }
        </Collapse>
      </div>
    </div>
  );
};

export default AuditionFaqs;
