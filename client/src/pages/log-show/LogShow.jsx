import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import {
  Star,

  TrendingUp,
  Save,
  Rss,
  Film,
} from "lucide-react";

import { getTrendingShows, searchShows, getShowDetails } from "../../api/show/show.api";
import { createReview } from "../../api/review/review.api";
import SearchInput from "../../components/ui/search-input/SearchInput";
import {
  Wrapper,
  Container,
  PageHeader,
  PageTitle,
  PageSubtitle,
  SearchWrap,
  SearchResults,
  SearchResultsHeader,
  SearchResultsTitle,
  SearchResultsList,
  SearchResultItem,
  SearchResultPoster,
  SearchResultInfo,
  SearchResultTitle,
  SearchResultMeta,
  SearchResultsFooter,
  ViewAllButton,
  FormGrid,
  PosterColumn,
  PosterPlaceholder,
  PosterPlaceholderContent,
  PosterPlaceholderIcon,
  PosterPlaceholderTitle,
  PosterPlaceholderText,
  PosterCard,
  Poster,
  PosterOverlay,
  PosterBadge,
  PosterTitle,
  PosterSub,
  FormColumn,
  FormSection,
  SectionTitle,

  StarsRow,
  StarBtn,
  RatingValue,
  FormTextarea,
  ToggleRow,
  ToggleLeft,
  ToggleInfo,
  ToggleLabel,
  ToggleDesc,
  Toggle,
  ToggleInput,
  ToggleTrack,
  ToggleThumb,
  CtaRow,
  BtnLog,
  BtnCancel,
  TrendingSection,
  TrendingHeader,
  TrendingGrid,
  TrendingCard,
  TrendingThumb,
  TrendingName,
  TrendingPlatform,
} from "./LogShow.styles";

const LogShow = () => {
  const navigate = useNavigate();
  const searchRef = useRef(null);

  // Search state
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [showResults, setShowResults] = useState(false);

  // Selected show state
  const [selectedShow, setSelectedShow] = useState(null);

  // Form state
  const [rating, setRating] = useState(0);
  const [reviewText, setReviewText] = useState("");
  const [postToFeed, setPostToFeed] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Trending shows state
  const [trendingShows, setTrendingShows] = useState([]);
  const [loadingTrending, setLoadingTrending] = useState(true);

  // Debounce search query
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(searchQuery);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  // Search shows using TanStack Query
  const { data: searchData, error: searchError, isFetching: isSearchFetching } = useQuery({
    queryKey: ["shows", "search", debouncedQuery],
    queryFn: async () => {
      if (!debouncedQuery || debouncedQuery.trim().length < 2) {
        return { shows: [], totalPages: 0, totalResults: 0 };
      }
      const response = await searchShows(debouncedQuery);
      console.log("Search response:", response);
      return response.data;
    },
    enabled: debouncedQuery.trim().length >= 2,
    staleTime: 1000 * 60, // 1 minute stale time
  });

  const searchResults = searchData?.shows || [];
  
  // Debug log
  useEffect(() => {
    if (searchError) {
      console.error("Search error:", searchError);
    }
    if (searchResults.length > 0) {
      console.log("Search results:", searchResults);
    }
  }, [searchError, searchResults]);

  // Fetch trending shows on mount
  useEffect(() => {
    const fetchTrending = async () => {
      try {
        const response = await getTrendingShows("week");
        if (response.success) {
          setTrendingShows(response.data.slice(0, 4));
        }
      } catch (error) {
        console.error("Failed to fetch trending shows:", error);
      } finally {
        setLoadingTrending(false);
      }
    };

    fetchTrending();
  }, []);

  // Close search results when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowResults(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Show results when fetching starts
  useEffect(() => {
    if (isSearchFetching) {
      setShowResults(true);
    }
  }, [isSearchFetching]);

  const handleSelectShow = async (show) => {
    try {
      const response = await getShowDetails(show.id);
      if (response.success) {
        setSelectedShow(response.data);
        setSearchQuery(response.data.title);
        setShowResults(false);
        setRating(0);
        setReviewText("");
      }
    } catch (error) {
      console.error("Failed to fetch show details:", error);
    }
  };

  const handleRatingClick = (value) => {
    setRating(value);
  };

  const handleSubmit = async () => {
    if (!selectedShow || rating === 0) return;

    setIsSubmitting(true);
    try {
      await createReview({
        tmdbId: selectedShow.id, // number
        title: selectedShow.title,
        slug: selectedShow.title.toLowerCase().replace(/\s+/g, "-"),
        type: "SHOW", // must be SHOW, MOVIE, or ANIME
        releaseYear: selectedShow.releaseYear,
        overview: selectedShow.overview,
        posterUrl: selectedShow.posterUrl,
        backdropUrl: selectedShow.backdropUrl,
        rating: rating, // integer 1-5
        reviewText: reviewText || null,
      });

      navigate("/feed");
    } catch (error) {
      console.error("Failed to submit review:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => {
    navigate(-1);
  };

  const hasSelectedShow = selectedShow !== null;

  return (
    <Wrapper>
      <Container>
        {/* Page Header */}
        <PageHeader>
          <PageTitle>Log a New Show</PageTitle>
          <PageSubtitle>Find your favorite show to start logging your progress.</PageSubtitle>
        </PageHeader>

        {/* Search */}
        <SearchWrap ref={searchRef}>
          <SearchInput
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Type a show name..."
          />

          {showResults && (isSearchFetching || searchResults.length > 0) && (
            <SearchResults>
              <SearchResultsHeader>
                <SearchResultsTitle>Suggested for you</SearchResultsTitle>
              </SearchResultsHeader>
              <SearchResultsList>
                {isSearchFetching ? (
                  <SearchResultItem $disabled>
                    <SearchResultInfo>
                      <SearchResultTitle>Searching...</SearchResultTitle>
                    </SearchResultInfo>
                  </SearchResultItem>
                ) : (
                  searchResults.slice(0, 5).map((show) => (
                    <SearchResultItem key={show.id} onClick={() => handleSelectShow(show)}>
                      <SearchResultPoster
                        style={{
                          backgroundImage: show.posterUrl ? `url(${show.posterUrl})` : "none",
                        }}
                      />
                      <SearchResultInfo>
                        <SearchResultTitle>{show.title}</SearchResultTitle>
                        <SearchResultMeta>
                          {show.originCountry || "TV"} • {show.releaseYear || "TBA"}
                        </SearchResultMeta>
                      </SearchResultInfo>
                    </SearchResultItem>
                  ))
                )}
              </SearchResultsList>
              {!isSearchFetching && searchResults.length > 0 && (
                <SearchResultsFooter>
                  <ViewAllButton>View all results</ViewAllButton>
                </SearchResultsFooter>
              )}
            </SearchResults>
          )}
        </SearchWrap>

        {/* Form Grid */}
        <FormGrid>
          {/* Poster Column */}
          <PosterColumn>
            {hasSelectedShow ? (
              <PosterCard>
                <Poster $img={selectedShow.posterUrl}>
                  <PosterOverlay>
                    {selectedShow.networks?.[0] && (
                      <PosterBadge>{selectedShow.networks[0]}</PosterBadge>
                    )}
                    <PosterTitle>{selectedShow.title}</PosterTitle>
                    <PosterSub>
                      {selectedShow.releaseYear || "TBA"}
                      {selectedShow.numberOfSeasons && ` • ${selectedShow.numberOfSeasons} Season${selectedShow.numberOfSeasons > 1 ? "s" : ""}`}
                    </PosterSub>
                  </PosterOverlay>
                </Poster>
              </PosterCard>
            ) : (
              <PosterPlaceholder>
                <PosterPlaceholderContent>
                  <PosterPlaceholderIcon>
                    <Film size={48} strokeWidth={1.5} />
                  </PosterPlaceholderIcon>
                  <PosterPlaceholderTitle>Select a Show</PosterPlaceholderTitle>
                  <PosterPlaceholderText>
                    Use the search bar above to find the series you're currently watching.
                  </PosterPlaceholderText>
                </PosterPlaceholderContent>
              </PosterPlaceholder>
            )}
          </PosterColumn>

          {/* Form Column */}
          <FormColumn>
            
              
           

            {/* Rating */}
            <FormSection $disabled={!hasSelectedShow}>
              <SectionTitle>Rating</SectionTitle>
              <StarsRow>
                {[1, 2, 3, 4, 5].map((value) => (
                  <StarBtn
                    key={value}
                    $active={value <= rating}
                    onClick={() => hasSelectedShow && handleRatingClick(value)}
                  >
                    <Star
                      size={36}
                      fill={value <= rating ? "currentColor" : "none"}
                    />
                  </StarBtn>
                ))}
                <RatingValue>{rating.toFixed(1)}</RatingValue>
              </StarsRow>
            </FormSection>

            {/* Review */}
            <FormSection $disabled={!hasSelectedShow}>
              <SectionTitle>Short Review</SectionTitle>
              <FormTextarea
                placeholder={
                  hasSelectedShow
                    ? "What did you think? No spoilers please…"
                    : "Search for a show first..."
                }
                value={reviewText}
                onChange={(e) => setReviewText(e.target.value)}
                disabled={!hasSelectedShow}
              />
            </FormSection>

            {/* Social + Actions */}
            <FormSection>
              <ToggleRow style={{ marginBottom: 24 }}>
                <ToggleLeft>
                  <Rss size={20} />
                  <ToggleInfo>
                    <ToggleLabel>Post to Feed</ToggleLabel>
                    <ToggleDesc>Let your followers see your update</ToggleDesc>
                  </ToggleInfo>
                </ToggleLeft>
                <Toggle $disabled={!hasSelectedShow}>
                  <ToggleInput
                    type="checkbox"
                    checked={postToFeed}
                    onChange={() => setPostToFeed(!postToFeed)}
                    disabled={!hasSelectedShow}
                  />
                  <ToggleTrack $checked={postToFeed}>
                    <ToggleThumb $checked={postToFeed} />
                  </ToggleTrack>
                </Toggle>
              </ToggleRow>

              <CtaRow>
                <BtnLog
                  onClick={handleSubmit}
                  disabled={!hasSelectedShow || rating === 0 || isSubmitting}
                >
                  <Save size={18} />
                  {isSubmitting ? "Logging..." : "Log Show"}
                </BtnLog>
                <BtnCancel onClick={handleCancel}>Cancel</BtnCancel>
              </CtaRow>
            </FormSection>
          </FormColumn>
        </FormGrid>

        {/* Trending */}
        <TrendingSection>
          <TrendingHeader>
            <TrendingUp size={20} />
            Trending Shows
          </TrendingHeader>

          <TrendingGrid>
            {loadingTrending
              ? Array.from({ length: 4 }).map((_, i) => (
                  <TrendingCard key={i}>
                    <TrendingThumb $img={null} />
                    <TrendingName>Loading...</TrendingName>
                  </TrendingCard>
                ))
              : trendingShows.map((show) => (
                  <TrendingCard key={show.id} onClick={() => handleSelectShow(show)}>
                    <TrendingThumb $img={show.backdropUrl || show.posterUrl} />
                    <TrendingName>{show.title}</TrendingName>
                    <TrendingPlatform>{show.originCountry || "TV"}</TrendingPlatform>
                  </TrendingCard>
                ))}
          </TrendingGrid>
        </TrendingSection>
      </Container>
    </Wrapper>
  );
}

export default LogShow;
