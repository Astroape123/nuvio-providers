// This is a test scraper to make sure Nuvio can load it.
function getStreams(tmdbId, mediaType, season, episode) {
    console.log("My scraper was triggered!");
    
    // We are just returning a test video link for now
    return Promise.resolve([
        {
            name: "Test Stream",
            title: "This is a test",
            url: "https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8",
            quality: "1080p",
            headers: {}
        }
    ]);
}
module.exports = { getStreams };
